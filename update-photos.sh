#!/bin/bash

# Photo Portfolio Update Script
# Run this script whenever you add new photos to automatically:
# 1. Generate thumbnails (720x720 square, centre crop) as WebP
# 2. Generate medium versions for the lightbox (2048px on the long side) as JPEG
# 3. Update script.js with all photos
#
# Thumbnails are WebP, about a third smaller than the equivalent JPEG with no
# visible difference at grid size; script.js swaps .jpg for .webp to find them.
# Medium versions are progressive JPEGs. Both are converted to sRGB (so Adobe
# RGB photos keep their colours) and stripped of EXIF metadata, including GPS
# location. Needs ImageMagick with WebP support: brew install imagemagick

THUMB_SIZE=720
MEDIUM_SIZE=2048
SRGB="/System/Library/ColorSync/Profiles/sRGB Profile.icc"
WEB_JPEG=(-strip -sampling-factor 4:2:0 -interlace JPEG)
# method=6: slowest, smallest encoding (the files are made once, served many times)
WEB_WEBP=(-strip -quality 75 -define webp:method=6)

if ! command -v magick > /dev/null; then
  echo "ImageMagick not found. Install it with: brew install imagemagick"
  exit 1
fi

if ! magick -list format | grep -q -i '^ *WEBP'; then
  echo "This ImageMagick can't write WebP. Reinstall it with: brew reinstall imagemagick"
  exit 1
fi

echo "=== Photo Portfolio Update Script ==="
echo ""

# Process all images in each category
for category in concert landscape nature travel urban; do
  echo "Processing $category folder..."
  mkdir -p "thumbnails/$category" "medium/$category"

  for img in "$category"/*.jpg; do
    if [ -f "$img" ]; then
      filename=$(basename "$img")
      thumbnail="thumbnails/$category/${filename%.jpg}.webp"

      # Check if thumbnail already exists
      if [ ! -f "$thumbnail" ]; then
        # Fill a square, then crop the overflow equally from both sides
        magick "$img" -auto-orient -profile "$SRGB" \
          -resize "${THUMB_SIZE}x${THUMB_SIZE}^" -gravity center -extent "${THUMB_SIZE}x${THUMB_SIZE}" \
          "${WEB_WEBP[@]}" "$thumbnail"

        echo "  ✓ Created thumbnail: ${filename%.jpg}.webp"
      fi

      # Check if medium version already exists
      if [ ! -f "medium/$category/$filename" ]; then
        # The trailing > only ever shrinks, never enlarges
        magick "$img" -auto-orient -profile "$SRGB" \
          -resize "${MEDIUM_SIZE}x${MEDIUM_SIZE}>" \
          "${WEB_JPEG[@]}" -quality 82 "medium/$category/$filename"

        echo "  ✓ Created medium: $filename"
      fi
    fi
  done
done

echo ""
echo "Updating script.js with all photos..."

# Generate the photos array
cat > /tmp/photos_temp.js << 'EOF'
// Photo data structure
const photos = [
EOF

for category in concert landscape nature travel urban; do
  echo "    // $category" >> /tmp/photos_temp.js
  for img in "$category"/*.jpg; do
    if [ -f "$img" ]; then
      filename=$(basename "$img")
      date=$(stat -f "%Sm" -t "%Y-%m-%d" "$img")
      title=$(basename "$img" .jpg)

      echo "    { src: '$category/$filename', title: '$title', category: '$category', date: '$date' }," >> /tmp/photos_temp.js
    fi
  done
  echo "" >> /tmp/photos_temp.js
done

echo "];" >> /tmp/photos_temp.js

# Replace the photos array in script.js
# Extract everything after the photos array
sed -n '/^\/\/ Shuffle array/,$p' script.js > /tmp/script_rest.js

# Combine new photos array with rest of the script
cat /tmp/photos_temp.js /tmp/script_rest.js > script.js.new
mv script.js.new script.js

# Clean up temp files
rm /tmp/photos_temp.js /tmp/script_rest.js

echo "✓ Updated script.js"
echo ""
echo "=== Done! ==="
echo "Total photos by category:"
for category in concert landscape nature travel urban; do
  count=$(ls -1 "$category"/*.jpg 2>/dev/null | wc -l | tr -d ' ')
  echo "  $category: $count photos"
done

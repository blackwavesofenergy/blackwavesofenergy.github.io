#!/bin/bash

# Photo Portfolio Update Script
# Run this script whenever you add new photos to automatically:
# 1. Generate thumbnails (20% size, 1:1 square crop)
# 2. Generate medium versions (50% size)
# 3. Update script.js with all photos

echo "=== Photo Portfolio Update Script ==="
echo ""

# Process all images in each category
for category in concert landscape nature travel urban; do
  echo "Processing $category folder..."

  for img in "$category"/*.jpg; do
    if [ -f "$img" ]; then
      filename=$(basename "$img")

      # Check if thumbnail already exists
      if [ ! -f "thumbnails/$category/$filename" ]; then
        # Get original dimensions
        width=$(sips -g pixelWidth "$img" | tail -1 | awk '{print $2}')
        height=$(sips -g pixelHeight "$img" | tail -1 | awk '{print $2}')

        # Find the smaller dimension for square crop
        if [ $width -lt $height ]; then
          crop_size=$width
        else
          crop_size=$height
        fi

        # Calculate 20% of original width for final thumbnail size
        thumb_size=$((width / 5))

        # Create square-cropped thumbnail
        sips --cropToHeightWidth "$crop_size" "$crop_size" "$img" --out "thumbnails/$category/$filename" > /dev/null 2>&1
        sips -Z "$thumb_size" "thumbnails/$category/$filename" --out "thumbnails/$category/$filename" > /dev/null 2>&1

        echo "  ✓ Created thumbnail: $filename"
      fi

      # Check if medium version already exists
      if [ ! -f "medium/$category/$filename" ]; then
        width=$(sips -g pixelWidth "$img" | tail -1 | awk '{print $2}')
        medium_width=$((width / 2))

        sips -Z "$medium_width" "$img" --out "medium/$category/$filename" > /dev/null 2>&1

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

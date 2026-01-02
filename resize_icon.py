#!/usr/bin/env python3
"""
Resize icon.png to create icon16.png, icon48.png, and icon128.png
for Chrome extension.
"""

try:
    from PIL import Image
except ImportError:
    print("Error: PIL/Pillow library is required.")
    print("Install it with: pip install Pillow")
    exit(1)

def resize_icon(source_file, sizes):
    """Resize the source icon to multiple sizes"""
    try:
        # Open the source image
        img = Image.open(source_file)
        print(f"Loaded {source_file} ({img.size[0]}x{img.size[1]})")
        
        # Resize to each required size
        for size in sizes:
            # Use high-quality resampling (LANCZOS) for best results
            resized = img.resize((size, size), Image.Resampling.LANCZOS)
            output_file = f'icon{size}.png'
            resized.save(output_file, 'PNG')
            print(f"Created {output_file} ({size}x{size})")
        
        print("\n✓ All icons created successfully!")
        return True
        
    except FileNotFoundError:
        print(f"Error: {source_file} not found!")
        return False
    except Exception as e:
        print(f"Error: {e}")
        return False

if __name__ == '__main__':
    sizes = [16, 48, 128]
    resize_icon('icon.png', sizes)


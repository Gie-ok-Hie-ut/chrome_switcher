#!/usr/bin/env python3
"""
Simple script to create placeholder icon files for Chrome extension.
Creates RGB square images using minimal PNG encoding.
"""

# Minimal valid PNG file (1x1 pixel, RGB)
# This creates a simple colored square PNG file
def create_png(size, color_name, color_hex):
    """Create a minimal PNG file with specified size and color"""
    # PNG signature + IHDR chunk + IDAT chunk + IEND chunk
    # This is a minimal valid PNG file structure
    png_signature = bytes([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])
    
    # Convert hex color to RGB
    r = int(color_hex[1:3], 16)
    g = int(color_hex[3:5], 16)
    b = int(color_hex[5:7], 16)
    
    # For a simple approach, let's use a library if available, otherwise create minimal PNG
    try:
        from PIL import Image
        img = Image.new('RGB', (size, size), color=color_hex)
        img.save(f'icon{size}.png')
        print(f'Created icon{size}.png ({color_name} square)')
        return True
    except ImportError:
        # Fallback: create using raw PNG data
        # This is complex, so let's just create a simple colored square using a different method
        print(f"PIL not available. Please install Pillow: pip install Pillow")
        print(f"Or manually create {size}x{size} pixel {color_name} square images")
        return False

if __name__ == '__main__':
    icons = [
        (16, 'Red', '#FF0000'),
        (48, 'Green', '#00FF00'),
        (128, 'Blue', '#0000FF')
    ]
    
    print("Creating placeholder icon images...")
    all_created = True
    for size, color_name, color_hex in icons:
        if not create_png(size, color_name, color_hex):
            all_created = False
    
    if all_created:
        print("\n✓ All icons created successfully!")
        print("These are temporary RGB square placeholders.")
    else:
        print("\nPlease install Pillow library: pip install Pillow")
        print("Or create the images manually as simple colored squares")


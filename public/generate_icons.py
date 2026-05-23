import os
from PIL import Image

public_dir = r"c:\Users\KADIYA\Desktop\ARTH\Personal\Mission Projects\PMJAY\medipackages\public"
icon_path = os.path.join(public_dir, "icon.png")

if not os.path.exists(icon_path):
    print("icon.png not found")
    exit(1)

try:
    img = Image.open(icon_path)
    
    # Generate favicon.ico (includes 16x16, 32x32, 48x48, 64x64)
    ico_path = os.path.join(public_dir, "favicon.ico")
    img.save(ico_path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print(f"Saved {ico_path}")
    
    # Generate apple-touch-icon.png (180x180)
    apple_path = os.path.join(public_dir, "apple-touch-icon.png")
    apple_img = img.resize((180, 180), Image.Resampling.LANCZOS)
    apple_img.save(apple_path, format="PNG")
    print(f"Saved {apple_path}")
    
    # Generate favicon-192x192.png for standard icon (Google search loves multiples of 48)
    favicon_192_path = os.path.join(public_dir, "favicon-192x192.png")
    favicon_192_img = img.resize((192, 192), Image.Resampling.LANCZOS)
    favicon_192_img.save(favicon_192_path, format="PNG")
    print(f"Saved {favicon_192_path}")

    # Generate a smaller OG image to avoid huge downloads (1200x630, padded)
    og_img = Image.new('RGB', (1200, 630), color='white')
    # Resize original icon to fit in 630 height
    icon_resized = img.resize((630, 630), Image.Resampling.LANCZOS)
    # Paste in center
    offset = ((1200 - 630) // 2, 0)
    # Handle RGBA to RGB for pasting if needed
    if icon_resized.mode == 'RGBA':
        og_img.paste(icon_resized, offset, icon_resized)
    else:
        og_img.paste(icon_resized, offset)
        
    og_path = os.path.join(public_dir, "og-image.png")
    og_img.save(og_path, format="PNG")
    print(f"Saved {og_path}")

except Exception as e:
    print(f"Error: {e}")

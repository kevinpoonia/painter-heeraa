#!/usr/bin/env python3
"""Run once to copy generated images from brain dir to project folder."""
import shutil, os

src_dir = '/home/kevinpoonia/.gemini/antigravity/brain/5f7a5681-f249-4693-b572-7175d8043ea4'
dst_dir = os.path.dirname(os.path.abspath(__file__))

files = {
    'hero_mural_art_1774509806012.png':     'hero.png',
    'portfolio_collage_1774509825315.png':  'portfolio_collage.png',
    'canvas_painting_art_1774509850079.png':'canvas.png',
    'wall_painting_interior_1774509868008.png': 'wall_interior.png',
    'artist_logo_1774509887508.png':        'logo.png',
}

for src_name, dst_name in files.items():
    src = os.path.join(src_dir, src_name)
    dst = os.path.join(dst_dir, dst_name)
    if os.path.exists(src):
        shutil.copy2(src, dst)
        print(f'✅ Copied: {dst_name}')
    else:
        print(f'❌ Not found: {src_name}')

print('\nDone! Open index.html in your browser.')

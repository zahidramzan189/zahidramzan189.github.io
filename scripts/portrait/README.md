# Regenerating the portrait variants

These Python scripts rebuilt the site's portraits from the original photo. They keep every pixel of the face, hair and clothing; only the background is replaced (dark cinematic navy), a faint blue rim light is added along the silhouette, and a light global grade is applied.

```bash
pip install pillow numpy rembg onnxruntime
# 1) subject mask
python -c "from rembg import remove,new_session;from PIL import Image;im=Image.open('photo.png').convert('RGB');remove(im,session=new_session('isnet-general-use'),only_mask=True,post_process_mask=True).save('mask.png')"
# 2) variants -> out/
mkdir -p out && python portrait.py photo.png mask.png out
cp out/portrait-*.webp out/portrait-*.jpg ../../public/images/portrait/ && cp out/og-portrait.jpg ../../public/images/og.jpg
```

The script expects a square, chest-up photo (like the original 1254×1254). Adjust the crop numbers at the bottom of `portrait.py` for other framings.

# Resume source

`Sri_Hari_Sirisipalli_CV.yaml` is the single source of truth. Rendered with [RenderCV](https://rendercv.com), theme `engineeringresumes` (Typst under the hood — proper industry typography, ATS-clean layout).

## Regenerate the PDF

```bash
pip install "rendercv[full]"
cd resume
rendercv render Sri_Hari_Sirisipalli_CV.yaml
cp rendercv_output/Sri_Hari_Sirisipalli_CV.pdf ../client/public/Sri_Hari_Sirisipalli_Resume.pdf
cp rendercv_output/Sri_Hari_Sirisipalli_CV.pdf ../Sri_Hari_Sirisipalli_Resume.pdf
```

The deployed PDF at `client/public/Sri_Hari_Sirisipalli_Resume.pdf` is served by GitHub Pages at `/Sri_Hari_Sirisipalli_Resume.pdf`. The root-level PDF is kept in sync for direct downloads from the repo.

## Edit workflow

Edit `Sri_Hari_Sirisipalli_CV.yaml`, run the render command above, commit the YAML and both PDFs together.

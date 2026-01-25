# Images Folder

Place all your portfolio images in this folder.

## Required Images

### Homepage Project Cards (3 images)
- `supersonic-hero.jpg` - Hero image for Supersonic
- `parenting-pod-hero.jpg` - Hero image for Parenting-Pod  
- `arcandash-hero.jpg` - Hero image for ArcandAsh

### Case Study Hero Images (3 images - with project titles in them)
These are large hero images that appear at the top of each case study page. They should include the project title designed into the image.
- `supersonic-hero.jpg` - Same hero image used on homepage
- `parenting-pod-hero.jpg` - Same hero image used on homepage
- `arcandash-hero.jpg` - Same hero image used on homepage

### Case Study Content Images (4-8+ images per project)
Add your case study images here. You can name them however you like, just make sure to update the paths in the corresponding case study data files.

**Example naming:**
- `supersonic-screen1.jpg`
- `supersonic-screen2.jpg`
- `supersonic-wireframe1.jpg`
- `parenting-pod-mockup.jpg`
- etc.

Or organize in subfolders:
```
/images/
  ├── supersonic/
  │   ├── hero.jpg
  │   ├── screen1.jpg
  │   └── screen2.jpg
  ├── parenting-pod/
  │   └── hero.jpg
  └── arcandash/
      └── hero.jpg
```

If using subfolders, reference them as: `"/images/supersonic/hero.jpg"`

## Supported Formats
- `.jpg`, `.jpeg`
- `.png`
- `.webp`
- `.svg`

## Where to Update Image Paths

After adding your images here, update the image paths in:

1. **Homepage cards:** `/src/app/data/projects.ts`
2. **Case Study 1:** `/src/app/data/caseStudy1.ts`
3. **Case Study 2:** `/src/app/data/caseStudy2.ts`
4. **Case Study 3:** `/src/app/data/caseStudy3.ts`

For detailed instructions, see `/IMAGE_GUIDE.md` in the root folder.

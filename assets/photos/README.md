# Photo Replacement Guide

Drop your photographs into this folder (`assets/photos/`) and configure the filenames in `js/main.js` under `CONFIG.photos`. Every placeholder frame automatically locks to the matching aspect ratio so your images fit cleanly without awkward cropping.

| Photo Slot (`CONFIG.photos`) | Recommended File Name | Aspect Ratio | Ideal Size | Section |
| --- | --- | --- | --- | --- |
| `brideEnvelope` | `bride-portrait.jpg` | 3:4 Portrait | 900 × 1200 px | Opening Envelope (Left) |
| `groomEnvelope` | `groom-portrait.jpg` | 3:4 Portrait | 900 × 1200 px | Opening Envelope (Right) |
| `coupleHero` | `couple-hero.jpg` | 2:3 Portrait | 1200 × 1800 px | Our Story Arch Portrait |
| `coupleSecondary1` | `couple-detail-1.jpg` | 3:4 Portrait | 900 × 1200 px | Our Story Left Portrait |
| `coupleSecondary2` | `couple-detail-2.jpg` | 3:4 Portrait | 900 × 1200 px | Our Story Right Portrait |
| `engagement` | `engagement.jpg` | 6:5 Landscape | 1200 × 1000 px | Engagement (Betrothal Ceremony) |
| `groomWelcome` | `groom-welcome.jpg` | 6:5 Landscape | 1200 × 1000 px | Groom's Welcome (Ceremonial Welcome) |
| `reception` | `reception.jpg` | 6:5 Landscape | 1200 × 1000 px | Wedding Reception |
| `muhurtham` | `muhurtham.jpg` | 6:5 Landscape | 1200 × 1000 px | Subha Muhurtham |
| `brideFamily` | `bride-family.jpg` | 4:3 Landscape | 1200 × 900 px | Bride's Family Card |
| `groomFamily` | `groom-family.jpg` | 4:3 Landscape | 1200 × 900 px | Groom's Family Card |
| `familyGroup` | `family-group.jpg` | 3:2 Landscape | 1500 × 1000 px | Family Gallery Banner |
| `venue` | `sri-abirami-mahal.jpg` | 3:2 Landscape | 1500 × 1000 px | Venue Section |

Example in `js/main.js`:
```js
photos: {
  coupleHero: 'assets/photos/couple-hero.jpg',
  brideFamily: 'assets/photos/bride-family.jpg',
  // Leave '' for any photo you haven't uploaded yet
}
```
Once a path is added, the placeholder artwork is seamlessly replaced by your photograph with click-to-zoom lightbox support.

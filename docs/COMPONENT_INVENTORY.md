# Component inventory

All components are written for this project. No code was copied from the surveyed libraries (see RESEARCH.md).

| Component | File | Purpose |
|--|--|--|
| ClothLens | `animations/ClothLens.tsx` | A slanted magnifier that follows the mouse over the fabric photographs. Decorative: the pictures are complete without it. |
| Drift | `animations/Drift.tsx` | Slow vertical drift for images inside fixed windows. |
| Lines | `animations/Lines.tsx` | Headline that rises line by line from behind its own baseline. Text stays plain and selectable. |
| SlantReveal | `animations/SlantReveal.tsx` | Image window that opens along the wordmark's slant while the picture inside settles. |
| AccountView | `commerce/AccountView.tsx` | Saved details and request history, on this device only |
| CartView | `commerce/CartView.tsx` | Quote bag page |
| CheckoutView | `commerce/CheckoutView.tsx` | Quote request: bag, contact details, files |
| BagLine, Bag | `commerce/QuoteBag.tsx` | Quote bag drawer and its lines |
| RequestForm | `commerce/RequestForm.tsx` | Contact and quote form with validation and uploads |
| WishButton | `commerce/WishButton.tsx` | Save to wishlist |
| WishlistView | `commerce/WishlistView.tsx` | Saved designs |
| Gallery | `galleries/ProductGallery.tsx` | Image views, hover magnifier, full-size dialog |
| ProductMedia | `galleries/ProductMedia.tsx` | Product images, with the 3D garment and fabric close-ups one tab away. |
| Bespoke | `homepage/BespokeStory.tsx` | The shirt stays still while the story changes it. Colors are applied live to a real STIGIX design. |
| Statement | `homepage/BrandStatement.tsx` | Words take on ink as you read down the page. |
| ColourBars | `homepage/ColourBars.tsx` | The 13 standard colors as slanted bars. Point, tap or tab to see one on a jersey. |
| Craft | `homepage/CraftStory.tsx` | Magnified cloth pulls back, then each picture wipes over the last along the slant. |
| Hero | `homepage/Hero.tsx` | Wordmark and athlete opening, unmasked by scroll |
| LookPreview | `homepage/LookbookPreview.tsx` | Collage with independent speeds. The outlined wordmark crosses behind it and fills in as it goes. |
| Process | `homepage/OrderProcess.tsx` | How an order runs |
| Performance | `homepage/PerformanceCollection.tsx` | A full-screen campaign image shrinks into the middle of the range it introduces. |
| Signature | `homepage/SignatureDesigns.tsx` | Sideways product rail |
| SportsGallery | `homepage/SportsGallery.tsx` | Vertical scroll drives a sideways gallery on wide screens. On small screens it is a native swipe row. |
| Cta | `layout/ContactBand.tsx` | Closing contact call |
| Footer | `layout/Footer.tsx` | Footer links and contact details |
| LETTERS, Logo | `layout/Logo.tsx` | Original STIGIX wordmark, traced to vector from the live site header. Do not redraw or stretch. |
| Overlays | `layout/Overlays.tsx` | One dialog for every card, so a page full of products never holds more than one preview scene. |
| PageHero | `layout/PageHero.tsx` | Inner page heading with slanted picture |
| Header | `navigation/Header.tsx` | Navigation, mega menu, bag and search buttons |
| MobileMenu | `navigation/MobileMenu.tsx` | Phone menu |
| SearchPanel | `navigation/SearchPanel.tsx` | Live search drawer |
| BuyBox | `products/BuyBox.tsx` | Color, size, quantity, add to quote bag |
| ProductCard | `products/ProductCard.tsx` | `morph` links the image to the product page. Use it on one list per page only. |
| Listing | `products/ProductListing.tsx` | Filters, sorting, animated grid |
| Recent | `products/RecentlyViewed.tsx` | Last products seen on this device |
| SearchView | `products/SearchResults.tsx` | Search page |
| originals, KitCanvas | `teamwear/KitCanvas.tsx` | Recolors the two main zones of an existing STIGIX design and adds name, number and logo. |
| Designer | `teamwear/TeamwearDesigner.tsx` | Team kit builder: sport, colors, roster, logo, sizes |
| Crumbs | `ui/Breadcrumbs.tsx` | Breadcrumb trail |
| Btn | `ui/Button.tsx` | Button with the lean of the STIGIX wordmark. |
| Icon | `ui/Icon.tsx` | Line icon set |
| JsonLd, crumbsLd | `ui/JsonLd.tsx` | Structured data |
| Pic | `ui/Picture.tsx` | Image from the central media config, cropped but never stretched. |
| Qty | `ui/QuantityInput.tsx` | Quantity stepper |
| Sheet | `ui/Sheet.tsx` | Native modal dialog: focus trap, Escape and inert background come from the browser. |
| CameraController | `viewer3d/CameraController.tsx` | Orbit, inertia, limits and eased moves. Remounted when the visible garment changes, so framing follows it. |
| FabricInspection | `viewer3d/FabricInspection.tsx` | Close-up buttons and notes |
| FullscreenViewer | `viewer3d/FullscreenViewer.tsx` | The same dialog element sits in the page or covers it, so the 3D scene is never rebuilt. The browser traps focus and handles Escape. |
| GarmentModel | `viewer3d/GarmentModel.tsx` | One garment: the printed outside and the lining, which share their shape. |
| GarmentViewer | `viewer3d/GarmentViewer.tsx` | Tells the page the garment has mounted, which is when loading ends. |
| Hotspots, SpotTracker | `viewer3d/Hotspots.tsx` | Markers over the garment. They are ordinary page buttons; SpotTracker keeps them on the cloth. |
| useGarmentMaterials | `viewer3d/MaterialController.ts` | Cloth materials: artwork on the first UV set, a tiled weave on the second, occlusion in the vertex colours. |
| ModelLoadingState | `viewer3d/ModelLoadingState.tsx` | Product image and progress while the model loads |
| Product360Viewer | `viewer3d/Product360Viewer.tsx` | Entry point for every 3D view. The 3D code and models download only once this is on the page. |
| ViewerControls | `viewer3d/ViewerControls.tsx` | View buttons, rotate, zoom, reset, full screen |
| ViewerFallback | `viewer3d/ViewerFallback.tsx` | Shown when the device has no WebGL 2, the model fails, or the graphics context is lost. |

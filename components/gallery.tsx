"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

const categories = [
  { id: "all", label: "All Work" },
  { id: "concept Arts", label: "concept Arts" },
  { id: "Potraits", label: "Potraits" },
  { id: "Product Design", label: "Product Design" },
  { id: "Sketches", label: "Sketches" },
  { id: "Oil Painting", label: "Oil Painting" },
  { id: "Water colors", label: "Water colors" },
  { id: "story board", label: "story board" },
  { id: "poster design", label: "poster design" },
];
/*..............concept art............*/
const artworks = [
  {
    id: 11,
    title: "Concept Arts",
    category: "concept Arts",
    image: "/concept_art/c_img1.jpg",
    year: "2024",
  },
  {
    id: 12,
    title: "Concept Arts",
    category: "concept Arts",
    image: "/concept_art/c_img2.jpg",
    year: "2024",
  },
  {
    id: 13,
    title: "Concept Arts",
    category: "concept Arts",
    image: "/concept_art/c_img4.jpg",
    year: "2024",
  },
  {
    id: 14,
    title: "Concept Arts",
    category: "concept Arts",
    image: "/concept_art/c_img5.jpg",
    year: "2024",
  },

  {
    id: 15,
    title: "Concept Arts",
    category: "concept Arts",
    image: "/concept_art/c_img6.jpg",
    year: "2024",
  },

  {
    id: 16,
    title: "Concept Arts",
    category: "concept Arts",
    image: "/concept_art/c_img7.jpg",
    year: "2024",
  },


  {
    id: 17,
    title: "Concept Arts",
    category: "concept Arts",
    image: "/concept_art/c_img8.jpg",
    year: "2024",
  },

  {
    id: 18,
    title: "Concept Arts",
    category: "concept Arts",
    image: "/concept_art/c_img9.jpg",
    year: "2024",
  },



  /*Product Design*/
  {
    id: 21,
    title: "Product Design",
    category: "Product Design",
    image: "/Product_design/cxde copy.jpg",
    year: "2024",
  },

  {
    id: 22,
    title: "Product Design",
    category: "Product Design",
    image: "/Product_design/hoodie.jpg",
    year: "2024",
  },

  {
    id: 23,
    title: "Product Design",
    category: "Product Design",
    image: "/Product_design/HST copy.jpg",
    year: "2024",
  },

  {
    id: 24,
    title: "Product Design",
    category: "Product Design",
    image: "/Product_design/po.jpg",
    year: "2024",
  },


  {
    id: 25,
    title: "Product Design",
    category: "Product Design",
    image: "/Product_design/s.jpg",
    year: "2024",
  },



  {
    id: 26,
    title: "Product Design",
    category: "Product Design",
    image: "/Product_design/Untitled-1.jpg",
    year: "2024",
  },

  {
    id: 27,
    title: "Product Design",
    category: "Product Design",
    image: "/Product_design/vfd.jpg",
    year: "2024",
  },

  /*Sketches*/

  {
    id: 31,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/108.jpg",
    year: "2024",
  },

  {
    id: 32,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/109.jpg",
    year: "2024",
  },

  {
    id: 33,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/110.jpg",
    year: "2024",
  },


  {
    id: 34,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo1.jpg",
    year: "2024",
  },


  {
    id: 35,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo2.jpg",
    year: "2024",
  },

  {
    id: 36,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo3.jpg",
    year: "2024",
  },
  {
    id: 37,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo4.jpg",
    year: "2024",
  },
  {
    id: 38,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo5.jpg",
    year: "2024",
  },
  {
    id: 39,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo6.jpg",
    year: "2024",
  },

  {
    id: 391,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo7.jpg",
    year: "2024",
  },
  {
    id: 392,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo8.jpg",
    year: "2024",
  },
  // watercolor
  {
    id: 41,
    title: "Water colors",
    category: "Water colors",
    image: "/watercolor/01.jpg",
    year: "2024",
  },
  {
    id: 42,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/02.jpg",
    year: "2024",
  },
  {
    id: 43,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/03.jpg",
    year: "2024",
  },
  {
    id: 44,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/04.jpg",
    year: "2024",
  },
  {
    id: 45,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/06.jpg",
    year: "2024",
  },
  {
    id: 46,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/07.jpg",
    year: "2024",
  },

  {
    id: 47,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/08.jpg",
    year: "2024",
  },

 {
    id: 48,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/09.jpg",
    year: "2024",
  },


 {
    id: 49,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/11.jpg",
    year: "2024",
  },

   {
    id: 492,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/12.jpeg",
    year: "2024",
  },

   {
    id: 493,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/13.jpeg",
    year: "2024",
  },
 {
    id: 495,
    title: "Water Colors",
    category: "Water colors",
    image: "/watercolor/15.jpeg",
    year: "2024",
  },


  // story_board
  {
    id: 51,
    title: "Story board",
    category: "story board",
    image: "/story_board/1.jpg",
    year: "2024",
  },
  {
    id: 52,
    title: "Story board",
    category: "story board",
    image: "/story_board/2.jpg",
    year: "2024",
  },
  {
    id: 532,
    title: "Story board",
    category: "story board",
    image: "/story_board/3.jpg",
    year: "2024",
  },
  {
    id: 54,
    title: "Story board",
    category: "story board",
    image: "/story_board/4.jpg",
    year: "2024",
  },
  {
    id: 55,
    title: "Story board",
    category: "story board",
    image: "/story_board/5.jpg",
    year: "2024",
  },
  {
    id: 56,
    title: "Story board",
    category: "story board",
    image: "/story_board/6.jpg",
    year: "2024",
  },

  // Sketches
  {
    id: 61,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/108.jpg",
    year: "2024",
  },
  {
    id: 62,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/109.jpg",
    year: "2024",
  },
  {
    id: 63,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/110.jpg",
    year: "2024",
  },
  {
    id: 64,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo1.jpg",
    year: "2024",
  },
  {
    id: 65,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo2.jpg",
    year: "2024",
  },
  {
    id: 66,
    title: "Sketches",
    category: "Sketches",
    image: "/sketches/lo3.jpg",
    year: "2024",
  },

  // potraits //

  {
    id: 71,
    title: "Potraits",
    category: "Potraits",
    image: "/potraits/kn.jpg",
    year: "2024",
  },

// poster designs
//   {
//     id: 81,
//     title: "Poster designs",
//     category: "Poster Designs",
//     image: "/poster_design/D1 big43.jpg",
//     year: "2024",
//   },

//  {
//     id: 82,
//     title: "Poster designs",
//     category: "Poster Designs",
//     image: "/poster_design/D1 big66.jpg",
//     year: "2024",
//   },

//  {
//     id: 83,
//     title: "Poster designs",
//     category: "Poster Designs",
//     image: "/poster_design/D1 big69.jpg",
//     year: "2024",
//   },

//    {
//     id: 84,
//     title: "Poster designs",
//     category: "Poster Designs",
//     image: "/poster_design/D1 big76.jpg",
//     year: "2024",
//   },


  
];

// export function Gallery() {
//   const [activeCategory, setActiveCategory] = useState("all");

//   const filteredArtworks =
//     activeCategory === "all"
//       ? artworks
//       : artworks.filter((art) => art.category === activeCategory);

//   return (
//     <section id="work" className="py-24 px-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-12">
//           <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
//             Portfolio
//           </p>
//           <h2 className="font-serif text-3xl md:text-5xl font-medium">
//             Selected Work
//           </h2>
//         </div>

//         {/* Category Filters */}
//         <div className="flex flex-wrap justify-center gap-2 mb-12">
//           {categories.map((cat) => (
//             <button
//               key={cat.id}
//               onClick={() => setActiveCategory(cat.id)}
//               className={cn(
//                 "px-5 py-2 text-sm rounded-full border transition-all",
//                 activeCategory === cat.id
//                   ? "bg-primary text-primary-foreground border-primary"
//                   : "bg-white text-muted-foreground border-border hover:border-foreground hover:text-foreground"
//               )}
//             >
//               {cat.label}
//             </button>
//           ))}
//         </div>

//         {/* Gallery Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredArtworks.map((artwork) => (
//             <div
//               key={artwork.id}
//               className="group relative aspect-[3/2] overflow-hidden rounded-lg bg-muted cursor-pointer"
//             >
//               <Image
//                 src={artwork.image || "/placeholder.svg"}
//                 alt={artwork.title}
//                 fill
//                 className="object-fit transition-transform duration-500 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-colors duration-300" />
//               <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <h3 className="font-serif text-xl text-background font-medium mb-1">
//                   {artwork.title}
//                 </h3>
//                 <p className="text-sm text-background/80 capitalize">
//                   {artwork.category.replace("-", " ")} · {artwork.year}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<typeof artworks[0] | null>(null);

  const filteredArtworks =
    activeCategory === "all"
      ? artworks
      : artworks.filter((art) => art.category === activeCategory);

  const handleImageClick = (artwork: typeof artworks[0]) => {
    setSelectedImage(artwork);
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
    // Restore body scroll
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
            Portfolio
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium">
            Selected Work
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-5 py-2 text-sm rounded-full border transition-all",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-white text-muted-foreground border-border hover:border-foreground hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((artwork) => (
            <div
              key={artwork.id}
              onClick={() => handleImageClick(artwork)}
              className="group relative aspect-[3/2] overflow-hidden rounded-lg bg-muted cursor-pointer"
            >
              <Image
                src={artwork.image || "/placeholder.svg"}
                alt={artwork.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="font-serif text-xl text-background font-medium mb-1">
                  {artwork.title}
                </h3>
                <p className="text-sm text-background/80 capitalize">
                  {artwork.category.replace("-", " ")} · {artwork.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal/Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 animate-in fade-in duration-200"
          onClick={handleCloseModal}
        >
          {/* Close Button */}
          <button
            onClick={handleCloseModal}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={selectedImage.image || "/placeholder.svg"}
                alt={selectedImage.title}
                fill
                className="object-contain"
                sizes="(max-width: 1280px) 100vw, 1280px"
                priority
              />
            </div>

            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
              <h3 className="font-serif text-2xl font-medium mb-2">
                {selectedImage.title}
              </h3>
              <p className="text-sm text-white/80 capitalize">
                {selectedImage.category.replace("-", " ")} · {selectedImage.year}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
// Everything about the venue lives here. Change it, save, and the site updates.
const VENUE = {
  // true: sample details, and the contact buttons only show what they would do.
  // Set to false once every detail and photo below is real.
  demo: true,

  phone: "024 000 0000",
  whatsapp: "233240000000",        // country code first, digits only
  email: "info@legendsden.example",
  address: "Near the town centre", // ", Wa" is added for you
  mapLink: "",                     // Google Maps "Share" link
  hours: "Monday to Saturday, 8am to 6pm",
  capacity: "400 seated, 600 standing",
  facebook: "",                    // full link
  instagram: "",                   // full link

  mainPhoto: "",                   // your own top picture, e.g. "photos/hall.jpg"

  // Gallery. Your own files go in the photos folder, e.g. file: "photos/main-hall.jpg"
  photos: [
    { file: "https://images.unsplash.com/photo-1779308936221-89739e035a53?w=900&q=60&auto=format&fit=crop", caption: "Dressed for a wedding ceremony" },
    { file: "https://images.unsplash.com/photo-1559223669-d7bb31d71f26?w=900&q=60&auto=format&fit=crop", caption: "Set in rows for a conference" },
    { file: "https://images.unsplash.com/photo-1765947384834-3bdcffcaffff?w=900&q=60&auto=format&fit=crop", caption: "Open floor for a reception" },
  ],
};

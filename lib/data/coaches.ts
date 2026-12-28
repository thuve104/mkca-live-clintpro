export type Coach = {
  name: string;
  photo: string;
  title: string;
  rating?: string;
  email?: string;
  phone: string;
  external?: boolean;
};

export const coaches: Coach[] = [
  {
    name: "DISHANTHAN. V",
    photo: "/images/coaches/disha.jpg",
    title: "ARENA INTERNATIONAL MASTER",
    rating: "1637",
    email: "dishanthangm@gmail.com",
    phone: "+94 77 527 3514",
  },
  {
    name: "THARSIKAN. V",
    photo: "/images/coaches/tharsi.png",
    title: "ARENA FEDERATION MASTER",
    rating: "1527",
    email: "tharsiktharsikan@gmail.com",
    phone: "+94 75 317 5528",
  },
  {
    name: "SABILSHAN. T",
    photo: "/images/coaches/sabilshan.jpg",
    title: "Professional Chess Coach",
    rating: "1413 (FIDE)",
    phone: "+94 76 267 1595",
  },
  {
    name: "KANARASAN. K",
    photo: "/images/coaches/kanarasan.jpg",
    title: "Professional Chess Coach",
    phone: "+94 77 142 4880",
  },
];

// One list of posts, used by the home page ("Latest from Blog") and the /blog page.
// Newest first. Add a new post here and it shows up in both places.
export type BlogPost = {
  title: string;
  tag: string;
  date: string;
  image: string;
  slug: string;
};


export const posts: BlogPost[] = [
  
{
  title: "Smartphone Addiction Detection Using Random Forest and SHAP Explainability",
  tag: "AI Research",
  date: "October 25, 2026",
  image: "/smartphone-addiction-research.png",
  slug: "smartphone-addiction-detection",
},

  {
    title: "Pattern Recognition: The Skill That Runs Everything",
    tag: "AI",
    date: "April 20, 2026",
    image: "/pattern_recoginition.png",
    slug: "pattern-recognition",
  },
];
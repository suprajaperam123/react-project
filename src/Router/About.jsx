import React from "react";


const About = () => {
  return (
    <div className="about-container">
      <h1>About KFC</h1>
      <p>
        Kentucky Fried Chicken (KFC) is one of the world’s most popular fast-food
        chains, known for its signature fried chicken recipe created by Colonel
        Harland Sanders in 1930. With its secret blend of 11 herbs and spices,
        KFC has become a global icon of crispy, flavorful chicken.
      </p>
      <p>
        Today, KFC operates thousands of restaurants worldwide, serving a wide
        variety of meals including fried chicken buckets, burgers, wraps, and
        sides. The brand continues to innovate while staying true to its
        original recipe.
      </p>
      <div className="about-highlights">
        <h2>Why People Love KFC</h2>
        <ul>
          <li>🍗 Famous 11 herbs & spices recipe</li>
          <li>🌍 Global presence in over 150 countries</li>
          <li>🥤 Wide variety of meals and sides</li>
          <li>👨‍🍳 Legacy of Colonel Sanders</li>
        </ul>
      </div>
    </div>
  );
};

export default About;

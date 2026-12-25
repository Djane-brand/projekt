import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";

// DOČASNĚ: ukázkové produkty. Později je nahradíme souborem data/products.js
const featuredProducts = [
  { id: 1, name: "Název produktu", price: "749,99", image: "" },
  { id: 2, name: "Název produktu", price: "749,99", image: "" },
  { id: 3, name: "Název produktu", price: "749,99", image: "" },
  { id: 4, name: "Název produktu", price: "749,99", image: "" },
  { id: 5, name: "Název produktu", price: "749,99", image: "" },
  { id: 6, name: "Název produktu", price: "749,99", image: "" },
];

// 9 fotek do galerie (zatím prázdné cesty)
const galleryPhotos = [
  "/images/gallery/1.jpg", "/images/gallery/2.jpg", "/images/gallery/3.jpg",
  "/images/gallery/4.jpg", "/images/gallery/5.jpg", "/images/gallery/6.jpg",
  "/images/gallery/7.jpg", "/images/gallery/8.jpg", "/images/gallery/9.jpg",
];

function Home() {
  return (
    <div>

      <main>
        {/* HERO */}
        <section className="hero" id="uvod">
          <div className="hero_main">
            <img src="../../public/posts/web picture.png" alt="Kolekce Djané" />
            <h1 className="hero_title">22.1. D
              
              <span className="span_englebert">R</span>
              
              OP!</h1>
          </div>

          <div className="hero_side">
            <img src="../../public/posts/post1.png" alt="" />
            <div className="hero_countdown">
              {/* Zatím natvrdo, odpočet naprogramujeme později */}
              <p>24 : 12 : 54</p>
              <Link to="/#produkty">Nahlédnout →</Link>
            </div>
          </div>
        </section>

        {/* O NÁS */}
        <section className="about" id="o-nas">
          <div className="about_text">
            <h2>To
              <span className="span_englebert">h</span>
              le<br />
              
              <span className="span_relLeft_2"><span className="span_englebert">j</span>
              e</span><br />
              
              <span className="span_relLeft_1">Djan
              <span className="span_englebert">é</span>
              .</span></h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse laoreet vitae augue sed lobortis. Nam metus sapien, placerat vel congue non, lobortis ac augue. In vel interdum tellus. Nulla enim nunc, pharetra at odio vel, finibus ultricies sapien. Sed pellentesque nisi nulla, non ultrices odio sollicitudin quis. Maecenas et nulla non sapien varius scelerisque. 
            </p>
            <p>
              Cras id est velit. Ut nulla massa, commodo et eros in, sollicitudin imperdiet ipsum. Nunc blandit eu eros a sollicitudin. Fusce auctor elit vel magna euismod, in vestibulum turpis tincidunt. Phasellus sodales lacus eu nisi tincidunt ultricies. Ut vestibulum, nulla a imperdiet tincidunt, est odio varius dolor, vitae auctor nunc ligula vel ex. Ut cursus erat quis libero consequat, nec pellentesque nulla fermentum.
            </p>
            <Link to="/#produkty" className="about_more">Více &gt;&gt;&gt;</Link>
          </div>

          <div className="about_visual">
            <img src="../../public/images/background/Group 1.png" alt="" />
            <a href="#galerie">Prozkoumejte Galerii</a>
          </div>
        </section>

        {/* PRODUKTY */}
        <section className="products" id="produkty">
          <h2>Pro
            <span className="span_englebert">d</span>
            ukt
            <span className="span_englebert">y</span>
            .</h2>
          <div className="products_grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>
        </section>

        {/* GALERIE */}
        <section className="gallery" id="galerie">
          <h2><span className="span_englebert">G</span>
            alerie.
            </h2>
          <div className="gallery_collage">
            <img
              className="gallery_shape"
              src="../../public/images/background/podkladGalerky.png"
              alt=""
            />
            <div className="gallery_photos">
              {galleryPhotos.map((src, index) => (
                <img key={index} src={src} alt={`Fotka z galerie ${index + 1}`} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
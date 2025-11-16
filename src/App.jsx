import { useState } from "react";
import "./App.css";
import ompletImage from "./assets/image-omelette.jpeg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div
        className="outfit-400 lg:w-190 md:w-4/5 sm:w-full gap-7  lg:p-10 md:p-10 sm:pt-0 flex flex-col bg-white mx-auto lg:my-20 md:my-20 rounded-2xl"
      >
        <img
          className="lg:rounded-2xl md:rounded-2xl"
          src={ompletImage}
          alt="omelette"
        />

        <div className="flex flex-col p-10 gap-7">
          <h1 className="young-serif text-3xl">
            Simple Omelette Recipe
          </h1>

          <p className="font-Outfit text-16px">
            An easy and quick dish, perfect for any meal. This classic omelette
            combines beaten eggs cooked to perfection, optionally filled with
            your choice of cheese, vegetables, or meats.
          </p>

          <div className="bg-[#fff5fa] p-5 leading-loose rounded-2xl">
            <h2 className="text-lg font-medium">Preparation time</h2>

            <ul className="p-2 text-1xl">
              <li className="flex gap-1">
                <p className="text-[#7b284f] inline mr-4">&bull;</p>
                <section>
                  <p className="inline outfit-600">Total:</p> Approximately 10 minutes
                </section>
              </li>

              <li className="flex gap-1">
                <p className="text-[#7b284f] inline mr-4">&bull;</p>
                <p className="inline font-medium">Preparation:</p> 5 minutes
              </li>

              <li className="flex gap-1">
                <p className="text-[#7b284f] inline mr-4">&bull;</p>
                <p className="inline font-medium">Cooking:</p> 5 minutes
              </li>
            </ul>
          </div>

          <div className="leading-loose rounded-2xl">
            <h2 className="text-2xl young-serif text-[#854632]">Ingredients</h2>

            <ul className="p-2 text-1xl">
              <li className="flex gap-1">
                <p className="text-[#854632] inline mr-4">&bull;</p>
                2-3 large eggs
              </li>

              <li className="flex gap-1">
                <p className="text-[#854632] inline mr-4">&bull;</p>
                Salt, to taste
              </li>

              <li className="flex gap-1">
                <p className="text-[#854632] inline mr-4">&bull;</p>
                Pepper, to taste
              </li>

              <li className="flex gap-1">
                <p className="text-[#854632] inline mr-4">&bull;</p>
                1 tablespoon of butter or oil
              </li>

              <li className="flex gap-1">
                <p className="text-[#854632] inline mr-4">&bull;</p>
                Optional fillings: cheese, diced vegetables, cooked meats, herbs
              </li>
            </ul>
          </div>

          <hr className="text-gray-300" />

          <div className="leading-loose">
            <h2 className="text-2xl young-serif text-[#854632]">Preparation time</h2>

            <ul className="p-2 text-1xl">
              <li className="flex">
                <section>
                  <p className="text-[#7b284f] inline mr-4 font-bold">1.</p>
                </section>

                <section>
                  <p className="inline outfit-400">Beat the eggs: </p>
                  In a bowl, beat the eggs with a pinch of salt and pepper until they are well mixed.
                  You can add a tablespoon of water or milk for a fluffier texture.
                </section>
              </li>

              <li className="flex">
                <section>
                  <p className="text-[#7b284f] inline mr-4 font-bold">2.</p>
                </section>

                <section>
                  <p className="inline font-medium">Heat the pan: </p>
                  Place a non-stick frying pan over medium heat and add butter or oil.
                </section>
              </li>

              <li className="flex">
                <section>
                  <p className="text-[#7b284f] inline mr-4 font-bold">3.</p>
                </section>

                <section>
                  <p className="inline font-medium">Cook the omelette: </p>
                  Once the butter is melted and bubbling, pour in the eggs. Tilt the pan to ensure
                  the eggs evenly coat the surface.
                </section>
              </li>

              <li className="flex">
                <section>
                  <p className="text-[#7b284f] inline mr-4 font-bold">4.</p>
                </section>

                <section>
                  <p className="inline font-medium">Add fillings (optional): </p>
                  When the eggs begin to set at the edges but are still slightly runny in the middle,
                  sprinkle your chosen fillings over one half of the omelette.
                </section>
              </li>

              <li className="flex">
                <section>
                  <p className="text-[#7b284f] inline mr-4 font-bold">5.</p>
                </section>

                <section>
                  <p className="inline font-medium">Fold and serve: </p>
                  As the omelette continues to cook, carefully lift one edge and fold it over the fillings.
                  Let it cook for another minute, then slide it onto a plate.
                </section>
              </li>

              <li className="flex">
                <section>
                  <p className="text-[#7b284f] inline mr-4 font-bold">6.</p>
                </section>

                <section>
                  <p className="inline font-medium">Enjoy:</p>
                  Serve hot, with additional salt and pepper if needed.
                </section>
              </li>
            </ul>
          </div>

          <hr className="text-gray-300" />

          <div className="flex flex-col gap-3">
            <h2 className="text-2xl young-serif text-[#854632]">Nutrition</h2>

            <p className="text-sm">
              The table below shows nutritional values per serving without the additional fillings.
            </p>

            <div className="text-sm leading-[3]">
              <section className="w-full pl-10 flex">
                <div className="w-1/2 outfit-400">Calories</div>
                <div className="w-1/2 font-bold text-[#854632]">277kcal</div>
              </section>

              <hr className="text-gray-300" />

              <section className="w-full flex pl-10">
                <div className="w-1/2 outfit-400">Carbs</div>
                <div className="w-1/2 font-bold text-[#854632]">0g</div>
              </section>

              <hr className="text-gray-300" />

              <section className="w-full pl-10 flex">
                <div className="w-1/2 outfit-400">Protein</div>
                <div className="w-1/2 font-bold text-[#854632]">20g</div>
              </section>

              <hr className="text-gray-300" />

              <section className="w-full pl-10 flex">
                <div className="w-1/2 outfit-400">Fat</div>
                <div className="w-1/2 font-bold text-[#854632]">22g</div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

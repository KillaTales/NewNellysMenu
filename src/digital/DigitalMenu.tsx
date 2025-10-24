// -----------------
// Slides (FULL MENU)
// -----------------
const slidesData = [
  {
    key: "breakfast",
    bg: "from-amber-500 via-orange-500 to-red-500",
    content: (
      <>
        {Title("🥞 Breakfast")}
        <Panel>
          <Card>
            <PhotoItem name="Mangú" imgSrc="/images/mangu.jpg" />
            <PhotoItem name="Yuca" imgSrc="/images/yuca.jpg" />
            <PhotoItem name="Papas" imgSrc="/images/papas.jpg" />
            <PhotoItem name="Yautía" imgSrc="/images/yautia.jpg" />
            <PhotoItem name="Green Banana" imgSrc="/images/green-banana.jpg" />
          </Card>
          <Card>
            <PhotoItem name="Fried Salami" imgSrc="/images/fried-salami.jpg" />
            <PhotoItem name="Fried Cheese" imgSrc="/images/fried-cheese.jpg" />
            <PhotoItem name="Fried Egg" imgSrc="/images/fried-egg.jpg" />
            <PhotoItem name="Spaghetti" imgSrc="/images/spaghetti.jpg" />
            <PhotoItem name="Stew Jamina" imgSrc="/images/stew-jamina.jpg" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
  {
    key: "salads-sandwiches",
    bg: "from-emerald-600 via-lime-600 to-green-700",
    content: (
      <>
        {Title("🥗 Salads • 🥪 Sandwiches")}
        <Panel>
          <Card title="Salads">
            <PhotoItem name="Green Salad" imgSrc="/images/green-salad.jpg" />
            <PhotoItem name="Potato Salad" imgSrc="/images/potato-salad.jpg" />
            <PhotoItem name="Russian Salad" imgSrc="/images/russian-salad.jpg" />
          </Card>
          <Card title="Sandwiches">
            <PhotoItem name="Jamon y Queso" imgSrc="/images/jamon-queso.jpg" />
            <PhotoItem name="Cubano" imgSrc="/images/cubano.jpg" />
            <PhotoItem name="Bistec" imgSrc="/images/bistec-sandwich.jpg" />
            <PhotoItem name="Pollo" imgSrc="/images/pollo-sandwich.jpg" />
            <PhotoItem name="Chimi" imgSrc="/images/chimi.jpg" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
  {
    key: "mofongos",
    bg: "from-yellow-500 via-amber-600 to-orange-600",
    content: (
      <>
        {Title("🥘 Mofongos")}
        <Card>
          <PhotoItem name="Chicken" imgSrc="/images/mofongo-chicken.jpg" />
          <PhotoItem name="Pork" imgSrc="/images/mofongo-pork.jpg" />
          <PhotoItem name="Cheese" imgSrc="/images/mofongo-cheese.jpg" />
          <PhotoItem name="Chicharron" imgSrc="/images/mofongo-chicharron.jpg" />
          <PhotoItem name="Shrimp" imgSrc="/images/mofongo-shrimp.jpg" />
          <PhotoItem name="Mix" imgSrc="/images/mofongo-mix.jpg" />
        </Card>
        {Footer}
      </>
    ),
  },
  // DAILY SPECIALS – grouped Mon/Tue, Wed/Thu, Fri–Sun (you can split into one day per slide if you prefer)
  {
    key: "specials-1",
    bg: "from-cyan-600 via-sky-600 to-blue-700",
    content: (
      <>
        {Title("🍛 Daily Specials – Mon & Tue")}
        <Panel>
          <Card title="Monday">
            <PhotoItem name="Baked Chicken" price="7/11" imgSrc="/images/baked-chicken.jpg" />
            <PhotoItem name="Stew Chicken" price="7/11" imgSrc="/images/stew-chicken.jpg" />
            <PhotoItem name="Macaroni & Beef" price="7/11" imgSrc="/images/macaroni-beef.jpg" />
            <PhotoItem name="Roast Pork" price="7/11" imgSrc="/images/roast-pork.jpg" />
            <PhotoItem name="Roast Onion Steak" price="10/14" imgSrc="/images/roast-onion-steak.jpg" />
            <PhotoItem name="Stew Beef" price="10/14" imgSrc="/images/stew-beef.jpg" />
            <PhotoItem name="Oxtails" price="12/16" imgSrc="/images/oxtails.jpg" />
            <PhotoItem name="Fried Smoked Pork Chops" price="11/15" imgSrc="/images/pork-chops.jpg" />
            <PhotoItem name="Fried Fish" price="12/16" imgSrc="/images/fried-fish.jpg" />
          </Card>
          <Card title="Tuesday">
            <PhotoItem name="Baked Chicken" price="7/11" imgSrc="/images/baked-chicken.jpg" />
            <PhotoItem name="Stew Chicken" price="7/11" imgSrc="/images/stew-chicken.jpg" />
            <PhotoItem name="Pepper Chicken" price="10/14" imgSrc="/images/pepper-chicken.jpg" />
            <PhotoItem name="Roast Pork" price="7/11" imgSrc="/images/roast-pork.jpg" />
            <PhotoItem name="Stew Eggplant" price="7/11" imgSrc="/images/stew-eggplant.jpg" />
            <PhotoItem name="Steak Beef" price="10/14" imgSrc="/images/steak-beef.jpg" />
            <PhotoItem name="Stew Beef" price="10/14" imgSrc="/images/stew-beef.jpg" />
            <PhotoItem name="Fried Fish" price="12/16" imgSrc="/images/fried-fish.jpg" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
  {
    key: "specials-2",
    bg: "from-purple-600 via-fuchsia-600 to-pink-600",
    content: (
      <>
        {Title("🍛 Daily Specials – Wed & Thu")}
        <Panel>
          <Card title="Wednesday">
            <PhotoItem name="Baked Chicken" price="7/11" imgSrc="/images/baked-chicken.jpg" />
            <PhotoItem name="Stew Chicken" price="7/11" imgSrc="/images/stew-chicken.jpg" />
            <PhotoItem name="Stew Beef" price="10/14" imgSrc="/images/stew-beef.jpg" />
            <PhotoItem name="Roast Pork" price="7/11" imgSrc="/images/roast-pork.jpg" />
            <PhotoItem name="BBQ Pork Ribs" price="11/15" imgSrc="/images/bbq-ribs.jpg" />
            <PhotoItem name="Fried Fish" price="12/16" imgSrc="/images/fried-fish.jpg" />
            <PhotoItem name="Fried Smoked Pork Chops" price="11/15" imgSrc="/images/pork-chops.jpg" />
            <PhotoItem name="Chicken Soup" price="6/12" imgSrc="/images/chicken-soup.jpg" />
          </Card>
          <Card title="Thursday">
            <PhotoItem name="Baked Chicken" price="7/11" imgSrc="/images/baked-chicken.jpg" />
            <PhotoItem name="Stew Chicken" price="7/11" imgSrc="/images/stew-chicken.jpg" />
            <PhotoItem name="Beef Chicken" price="10/14" imgSrc="/images/beef-chicken.jpg" />
            <PhotoItem name="Roast Pork" price="7/11" imgSrc="/images/roast-pork.jpg" />
            <PhotoItem name="Steak & Onions" price="10/14" imgSrc="/images/steak-onions.jpg" />
            <PhotoItem name="Stew Beef" price="10/14" imgSrc="/images/stew-beef.jpg" />
            <PhotoItem name="Codfish" price="12/16" imgSrc="/images/codfish.jpg" />
            <PhotoItem name="Fried Pork" price="7/11" imgSrc="/images/fried-pork.jpg" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
  {
    key: "specials-3",
    bg: "from-rose-600 via-red-600 to-orange-700",
    content: (
      <>
        {Title("🍛 Daily Specials – Fri to Sun")}
        <Panel>
          <Card title="Friday">
            <PhotoItem name="Baked Chicken" price="7/11" imgSrc="/images/baked-chicken.jpg" />
            <PhotoItem name="Stew Chicken" price="7/11" imgSrc="/images/stew-chicken.jpg" />
            <PhotoItem name="BBQ Pork Ribs" price="11/15" imgSrc="/images/bbq-ribs.jpg" />
            <PhotoItem name="Roast Pork" price="7/11" imgSrc="/images/roast-pork.jpg" />
            <PhotoItem name="Stew Eggplant" price="7/11" imgSrc="/images/stew-eggplant.jpg" />
            <PhotoItem name="Steak & Onions" price="10/14" imgSrc="/images/steak-onions.jpg" />
            <PhotoItem name="Stew Oxtails" price="12/16" imgSrc="/images/oxtails.jpg" />
            <PhotoItem name="Fried Smoked Pork Chops" price="11/15" imgSrc="/images/pork-chops.jpg" />
          </Card>
          <Card title="Saturday">
            <PhotoItem name="Baked Chicken" price="7/11" imgSrc="/images/baked-chicken.jpg" />
            <PhotoItem name="Stew Chicken" price="7/11" imgSrc="/images/stew-chicken.jpg" />
            <PhotoItem name="Stew Pork" price="7/11" imgSrc="/images/stew-pork.jpg" />
            <PhotoItem name="Stew Goat" price="11/15" imgSrc="/images/stew-goat.jpg" />
            <PhotoItem name="Steak & Onions" price="10/14" imgSrc="/images/steak-onions.jpg" />
            <PhotoItem name="Codfish" price="12/16" imgSrc="/images/codfish.jpg" />
            <PhotoItem name="Fried Smoked Pork Chops" price="11/15" imgSrc="/images/pork-chops.jpg" />
            <PhotoItem name="Fried Bonine Chicken" price="8/14" imgSrc="/images/fried-bonine-chicken.jpg" />
            <PhotoItem name="Fried Pork" price="7/11" imgSrc="/images/fried-pork.jpg" />
          </Card>
          <Card title="Sunday">
            <PhotoItem name="Baked Chicken" price="7/11" imgSrc="/images/baked-chicken.jpg" />
            <PhotoItem name="Stew Chicken" price="7/11" imgSrc="/images/stew-chicken.jpg" />
            <PhotoItem name="Roast Pork" price="7/11" imgSrc="/images/roast-pork.jpg" />
            <PhotoItem name="Spare Ribs" price="11/14" imgSrc="/images/spare-ribs.jpg" />
            <PhotoItem name="Spaghetti w/ Shrimp" price="11/16" imgSrc="/images/spaghetti-shrimp.jpg" />
            <PhotoItem name="Stew Oxtails" price="12/16" imgSrc="/images/oxtails.jpg" />
            <PhotoItem name="Steak & Onions" price="10/14" imgSrc="/images/steak-onions.jpg" />
            <PhotoItem name="Fried Tilapia" price="12/16" imgSrc="/images/fried-tilapia.jpg" />
            <PhotoItem name="Seafood Rice" price="11/14" imgSrc="/images/seafood-rice.jpg" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
  {
    key: "sides",
    bg: "from-zinc-700 via-neutral-700 to-stone-700",
    content: (
      <>
        {Title("🥟 Sides")}
        <Panel>
          <Card>
            <PhotoItem name="Fried Sweet Potato" price="5" imgSrc="/images/fried-sweet-potato.jpg" />
            <PhotoItem name="Green Bananas" price="5" imgSrc="/images/green-banana.jpg" />
            <PhotoItem name="Sweet Plantains" price="5" imgSrc="/images/sweet-plantains.jpg" />
          </Card>
          <Card>
            <PhotoItem name="Fried Sweet Plantains" price="5" imgSrc="/images/fried-sweet-plantains.jpg" />
            <PhotoItem name="Fried Yucca" price="5" imgSrc="/images/fried-yucca.jpg" />
            <PhotoItem name="Fried Potato Ball" price="3" imgSrc="/images/fried-potato-ball.jpg" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
  {
    key: "drinks",
    bg: "from-sky-600 via-indigo-600 to-blue-700",
    content: (
      <>
        {Title("🧃 Juices • 🥤 Shakes")}
        <Panel>
          <Card title="Juices">
            <PhotoItem name="Passionfruit" price="4" imgSrc="/images/passionfruit-juice.jpg" />
            <PhotoItem name="Tamarind" price="4" imgSrc="/images/tamarind-juice.jpg" />
            <PhotoItem name="Lemonade" price="3" imgSrc="/images/lemonade.jpg" />
            <PhotoItem name="Mango" price="3" imgSrc="/images/mango-juice.jpg" />
            <PhotoItem name="Tamarindo" price="3" imgSrc="/images/tamarindo-juice.jpg" />
            <PhotoItem name="Soursop" price="4" imgSrc="/images/soursop-juice.jpg" />
            <PhotoItem name="Marney" price="4" imgSrc="/images/marney-juice.jpg" />
            <PhotoItem name="Morir Soñando" price="4" imgSrc="/images/morir-sonando.jpg" />
          </Card>
          <Card title="Shakes (each)">
            <PhotoItem name="Mango" price="5" imgSrc="/images/mango-shake.jpg" />
            <PhotoItem name="Banana" price="5" imgSrc="/images/banana-shake.jpg" />
            <PhotoItem name="Papaya" price="5" imgSrc="/images/papaya-shake.jpg" />
            <PhotoItem name="Pineapple" price="5" imgSrc="/images/pineapple-shake.jpg" />
            <PhotoItem name="Strawberry" price="5" imgSrc="/images/strawberry-shake.jpg" />
            <PhotoItem name="Passionfruit" price="5" imgSrc="/images/passionfruit-shake.jpg" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
  {
    key: "desserts",
    bg: "from-amber-600 via-yellow-600 to-orange-700",
    content: (
      <>
        {Title("🍰 Desserts")}
        <Panel>
          <Card>
            <PhotoItem name="Tres Leche" price="4" imgSrc="/images/tres-leche.jpg" />
            <PhotoItem name="Rice Pudding" price="4" imgSrc="/images/rice-pudding.jpg" />
            <PhotoItem name="Flan" price="4" imgSrc="/images/flan.jpg" />
          </Card>
          <Card>
            <PhotoItem name="Carrot Cake" price="4" imgSrc="/images/carrot-cake.jpg" />
            <PhotoItem name="Pineapple Cake" price="4" imgSrc="/images/pineapple-cake.jpg" />
            <PhotoItem name="Strawberry Cake" price="4" imgSrc="/images/strawberry-cake.jpg" />
            <PhotoItem name="Dominican Cake" price="4" imgSrc="/images/dominican-cake.jpg" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
];
}

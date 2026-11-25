import { useState, useMemo } from "react";
import { Utensils, Coffee, Pizza, Flame, Sparkles, Search, Clock, Info } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export type MenuItem = {
  name: string;
  price: string;
  description?: string;
  badge?: string;
  note?: string;
};

export type MenuSubCategory = {
  subtitle?: string;
  note?: string;
  items: MenuItem[];
};

export type MenuCategory = {
  id: string;
  name: string;
  icon: typeof Utensils;
  note?: string;
  subcategories: MenuSubCategory[];
};

const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "breakfast",
    name: "Breakfast & Sides",
    icon: Coffee,
    note: "Scratch-cooked morning favorites & classic sides",
    subcategories: [
      {
        subtitle: "Pancakes",
        note: "2 cakes served with choice of meat • Upgrade to local made maple syrup +.99",
        items: [
          { name: "Traditional Buttermilk", price: "$7.49", description: "Classic fluffy buttermilk pancakes served with choice of meat." },
          { name: "Blueberry Pancakes", price: "$8.49", description: "Packed with juicy blueberries, served with choice of meat." },
          { name: "Sweet Potato Pancakes", price: "$8.99", description: "Sweet potato pancakes topped with honey butter and candied pecans.", badge: "House Special" },
        ],
      },
      {
        subtitle: "Stuffed Brioche French Toast",
        note: "Add local made maple syrup +.99",
        items: [
          { name: "Raspberries & Cream Cheese", price: "$9.49", description: "Thick-cut brioche stuffed with raspberries and cream cheese." },
          { name: "Lemon Blueberry & Cream Cheese", price: "$9.49", description: "Bright lemon, blueberries, and rich cream cheese in brioche toast.", badge: "Popular" },
        ],
      },
      {
        subtitle: "Morning Favorites & Platters",
        items: [
          { name: "Waffle + Hen", price: "$10.99", description: "Truly southern pairing of crispy fried chicken breast and a sweet waffle with a drizzle of maple gravy.", badge: "Signature" },
          { name: "Biscuits & Gravy", price: "$8.49", description: "Two open-faced biscuits covered in homemade sausage gravy (Mom's recipe). Half order $5.49." },
          { name: "Put a Fork in Me", price: "$12.99", description: "Three eggs any way, breakfast potatoes, choice of two meats, with toast.", badge: "Big Feast" },
          { name: "One Fork Platter", price: "$5.49", description: "One egg, choice of meat & toast." },
          { name: "Two Fork Platter", price: "$6.49", description: "Two eggs, choice of meat & toast." },
        ],
      },
      {
        subtitle: "Hash",
        note: "$9.99 • Topped with two eggs and served with toast",
        items: [
          { name: "Traditional Corned Beef & Potato Hash", price: "$9.99", description: "House corned beef with seasoned breakfast potatoes and eggs." },
          { name: "Chorizo & Potato Hash", price: "$9.99", description: "Spicy chorizo sausage with golden potatoes and eggs." },
          { name: "Southern Pulled Pork Hash", price: "$9.99", description: "Tender pulled pork over crispy breakfast potatoes and eggs." },
          { name: "Veggie & Avocado Hash", price: "$9.99", description: "Fresh avocado, mushrooms, peppers, onions, and potatoes with eggs." },
        ],
      },
      {
        subtitle: "Omelets",
        note: "$10.49 • Served with house potatoes & toast",
        items: [
          { name: "Veggie Omelet", price: "$10.49", description: "Loaded with fresh mushrooms, onions, peppers, and melted Swiss cheese." },
          { name: "Spicy Mex Omelet", price: "$10.49", description: "Onions, chorizo, peppers, jalapenos & Swiss cheese." },
          { name: "Meat Lovers Omelet", price: "$10.49", description: "Ham, bacon, sausage and melted American cheese.", badge: "Favorite" },
        ],
      },
      {
        subtitle: "Sides & Coffee",
        items: [
          { name: "Plath's Bacon (3)", price: "$3.49", description: "Thick-cut local Plath's bacon." },
          { name: "Sausage (2) or Ham", price: "$3.49" },
          { name: "House Potatoes", price: "$2.99" },
          { name: "Sausage Gravy", price: "$3.49" },
          { name: "Toast", price: "$1.99" },
          { name: "Side of Biscuits", price: "$1.99" },
          { name: "Oatmeal", price: "$4.99", description: "Served warm with butter and brown sugar." },
          { name: "Thrive Farmers Gordon Blend Coffee", price: "Fresh Brewed", description: "Locally roasted specialty coffee blend." },
        ],
      },
    ],
  },
  {
    id: "good-eats",
    name: "Good Eats & Subs",
    icon: Utensils,
    note: "All subs and sandwiches served with homemade chips, fries or coleslaw (+2.00 for sweet potato fries or onion rings)",
    subcategories: [
      {
        items: [
          { name: "Kari's Kreation", price: "$14.50", description: "Sub with turkey, Swiss cheese, and cranberry mayo.", badge: "Chef Recommendation" },
          { name: "The Red Green", price: "$14.00", description: "Ciabatta bread, turkey, pesto, roasted red peppers and havarti cheese." },
          { name: "Porky Melt", price: "$15.00", description: "Grilled white bread, American cheese, pulled pork, crispy onion straws, southwest sauce and BBQ sauce." },
          { name: "Baked Italian", price: "$14.50", description: "Sub with ham, salami, onions, tomatoes, lettuce, mozzarella cheese, mayo and Italian dressing." },
          { name: "Cali-Greek", price: "$16.00", description: "Grilled chicken, Kalamata olives, feta, cucumber, avocado and Plath's bacon with lemon dill aioli.", badge: "Popular" },
          { name: "Traditional Reuben", price: "$14.50", description: "Corned beef or turkey with Swiss cheese, sauerkraut, and Russian dressing on grilled rye." },
          { name: "Rachel Wrap", price: "$14.50", description: "Wrap stuffed with turkey, Swiss cheese, coleslaw, and thousand island dressing." },
          { name: "Wacky Waffles", price: "$14.50", description: "Crunchy spud waffles, fried chicken, red onions, avocado, tomatoes, topped with mango habanero & southwest sauce." },
          { name: "Parker's Sassy Chicken Sami", price: "$16.00", description: "Deep-fried chicken fritter tossed in hot honey sauce, topped with coleslaw and sweet & spicy pickles on a bun.", badge: "Spicy" },
          { name: "Picnic Turkey", price: "$15.00", description: "Ciabatta bread, turkey, avocado, Plath's bacon, havarti, lettuce, pickles, banana peppers and caesar pesto dressing." },
          { name: "Bougie Clucking Quesadilla", price: "$16.50", description: "Boursin cheese, sautéed onions, chicken, jalapeño, avocado served with chips and salsa." },
          { name: "Caesars Last Wrap", price: "$14.50", description: "Crispy chicken, romaine lettuce, Parmesan cheese, tortilla strips, and Caesar dressing." },
          { name: "Greek Gyro", price: "$16.00", description: "Grilled flatbread, gyro meat, red onions, tomatoes and homemade tzatziki sauce." },
        ],
      },
    ],
  },
  {
    id: "burgers-baskets",
    name: "Burgers & Baskets",
    icon: Flame,
    note: "1/3 lb fresh hand-pattied craft burgers & pub style baskets served with slaw & fries or house chips (+2.00 onion rings or sweet potato fries)",
    subcategories: [
      {
        subtitle: "Signature Craft Burgers",
        items: [
          { name: "Luvdis Burger", price: "$16.00", description: "If you like the 'Big Mac' you'll Luvdis! Two patties, special sauce, lettuce, cheese, pickles, onions.", badge: "Customer Favorite" },
          { name: "Grizzly Melt", price: "$17.50", description: "Grilled rye bread with Swiss cheese, sautéed onions, mushrooms, jalapenos and Plath's bacon." },
          { name: "Bacon Jam Juicy Lucy", price: "$17.50", description: "Grilled burger, baked Parmesan cheese crisps, bacon jam, sweet-n-spicy pickles and havarti cheese.", badge: "Signature" },
          { name: "2 Pigs 1 Cow", price: "$17.50", description: "Grilled burger, bacon, pulled pork, BBQ sauce, crispy onion straws and sweet & spicy pickles." },
          { name: "B-Hart Burger", price: "$17.50", description: "Grilled onions, jalapenos, bacon, American cheese and southwest sauce." },
          { name: "BYOB (Build Your Own Burger)", price: "$14.50", description: "Start with a fresh 1/3 lb. patty and build to your heart's content. Cheese +1.50 (American, Cheddar, Swiss, Mozzarella, Bleu). Toppings +2.00 (Plath's Bacon, 'Shrooms, Grilled Onions)." },
        ],
      },
      {
        subtitle: "Pub Style Baskets",
        note: "Served with slaw and choice of fries or house made chips",
        items: [
          { name: "Chicken Tenders Basket", price: "$14.00", description: "Golden crispy chicken tenders with dipping sauce." },
          { name: "Shrimp Basket", price: "$14.50", description: "Crispy fried shrimp served with cocktail sauce." },
          { name: "Cod Basket", price: "$14.50", description: "Hand cut and lightly dusted cod fillets fried to perfection.", badge: "Fresh Seafood" },
          { name: "Boneless Wings Basket", price: "$14.00", description: "Choose your sauce: BBQ, Mild, Hot, Garlic Parmesan or Sweet Habanero." },
        ],
      },
    ],
  },
  {
    id: "starters-salads",
    name: "Appetizers & Salads",
    icon: Sparkles,
    note: "Sharable starters and fresh loaded meal salads",
    subcategories: [
      {
        subtitle: "Appetizers",
        items: [
          { name: "Elotes", price: "$10.00", description: "Grilled sweet corn, feta, red onions, lime, mayo and seasonings served with homemade tortilla chips." },
          { name: "Loaded Poutine", price: "$12.50", description: "Crispy fries topped with Wisconsin cheese curds, chunks of slow roasted pot roast topped with rich beef gravy.", badge: "Must Try" },
          { name: "Steamed Mussels", price: "$16.50", description: "1 lb. of fresh mussels steamed in a fragrant white wine and garlic sauce." },
          { name: "French Onion Dip", price: "$8.50", description: "Homemade French onion dip served with our crispy house-made chips." },
          { name: "Mozzarella Sticks", price: "$9.50", description: "Thick cut mozzarella, hand battered and fried. Served with homemade marinara sauce." },
        ],
      },
      {
        subtitle: "Fresh Salads",
        items: [
          { name: "Chipotle Lime Salad", price: "$17.50", description: "Greens, black beans, avocado, elotes, red onions, tomatoes, cheddar cheese, tortilla strips and grilled chicken.", badge: "Hearty" },
          { name: "The Karen Salad", price: "$14.50", description: "Fresh greens, dried cherries, walnuts, fresh seasonal fruit and bleu cheese." },
          { name: "NY Strip Steak Salad", price: "$18.00", description: "7oz New York strip, fresh greens, tomatoes, red onions, house croutons and bleu cheese." },
          { name: "Caesar Salad", price: "$10.00", description: "Classic Caesar with crisp romaine, Parmesan, croutons ($13.50 with grilled chicken)." },
          { name: "Cobb Salad", price: "$17.50", description: "An old favorite: grilled chicken, eggs, avocado, red onions, bacon, tomatoes and bleu cheese." },
          { name: "Greek Salad", price: "$17.50", description: "Greens, beets, pickled red onions, feta, kalamata olives, tzatziki, chickpeas, cucumber and tomato with choice of chicken or gyro meat." },
        ],
      },
    ],
  },
  {
    id: "dinner",
    name: "Dinner Specialties",
    icon: Clock,
    note: "Served after 4:00 PM • Accompanied by your choice of salad or coleslaw",
    subcategories: [
      {
        items: [
          { name: "Thai Satay", price: "$22.50", description: "Char-grilled marinated chicken skewer, served with udon noodles tossed in a homemade peanut sauce, chives, crushed peanuts and pickled red onions.", badge: "Chef Special" },
          { name: "Garlic Chicken Pasta", price: "$20.50", description: "Pan fried Parmesan chicken breast with white wine and garlic sauce served over pasta." },
          { name: "Mac & Cheese", price: "$14.50", description: "Rich creamy mac & cheese. Upgrade to Loaded (fried chicken, bacon, BBQ sauce) or BBQ (pulled pork) for $18.50." },
          { name: "Mediterranean Salmon", price: "$22.00", description: "Parmesan baked salmon, roasted red pepper, sautéed spinach, and feta over a bed of lemony rice.", badge: "Seafood Choice" },
          { name: "Baked Cod", price: "$22.50", description: "Parmesan encrusted, baked to perfection and served with house potatoes and vegetable." },
          { name: "Coconut Lemon Baked Cod", price: "$22.50", description: "Coconut milk and lemon sauce infuse the cod for a well-balanced burst of flavors. Served over rice with broccoli." },
          { name: "Shrimp Scampi", price: "$21.50", description: "Succulent shrimp in white wine and lemon garlic sauce served over pasta." },
          { name: "Whitefish Dinner", price: "$28.00", description: "Great Lakes-caught whitefish served with house potatoes and vegetable. Preparation: Parmesan Encrusted, Blackened, Lemon Pepper, or Pan Fried.", badge: "Local Great Lakes" },
          { name: "New York Strip (14oz)", price: "Market Price", description: "Handcut 14oz New York strip steak, served with house potatoes and fresh vegetable." },
          { name: "Mom's Meatloaf", price: "$18.00", description: "Classic comforting meatloaf served with mashed potatoes, gravy, and vegetable." },
        ],
      },
    ],
  },
  {
    id: "pizzas",
    name: "Pizza Pies & Breadsticks",
    icon: Pizza,
    note: "14\" 8-Slice Hand-crafted Pizza Pies",
    subcategories: [
      {
        subtitle: "14\" Signature Pizzas ($17.49)",
        items: [
          { name: "BBQ Chicken Pizza", price: "$17.49", description: "Grilled red onions, grilled chicken, house-made BBQ sauce and mozzarella cheese." },
          { name: "Margherita Pizza", price: "$17.49", description: "House-made marinara sauce, fresh mozzarella cheese, garlic buttered crust and finished with fresh basil.", badge: "Classic" },
          { name: "Pickled Porker Pizza", price: "$17.49", description: "Sweet & spicy pickles, caramelized red onion, ham, and a drizzle of our signature BBQ sauce.", badge: "Unique" },
          { name: "BLT Pizza", price: "$17.49", description: "An all-American sandwich makes its way onto a crisp pizza crust." },
        ],
      },
      {
        subtitle: "Build Your Own & Sides",
        items: [
          {
            name: "Build Your Own 14\" Pizza",
            price: "$12.99",
            description: "Starts with 14\" cheese pizza base. Each additional topping +$1.50.",
            note: "Toppings: Pepperoni, Sausage, Ham, Bacon, Salami, Fresh Basil, Diced Tomatoes, Green Peppers, Mushrooms, Onions, Caramelized Red Onions, Jalapenos, Black Olives, Banana Peppers. Dipping Sauces (.75): Homemade Ranch, Pizza Sauce.",
          },
          { name: "Cheesy Bread Sticks", price: "$5.99", description: "Warm baked cheesy breadsticks served with house marinara sauce." },
        ],
      },
    ],
  },
];

type MenuSectionProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  className?: string;
};

export default function MenuSection({
  tag = "Full Restaurant Menu",
  title = "Delicious Eats & Prices",
  titleMuted = "Freshly prepared every day.",
  description = "From famous breakfast hash & brioche french toast to 1/3 lb signature burgers, Great Lakes whitefish, and hand-crafted 14\" pizza pies.",
  className,
}: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("breakfast");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const currentCategory = useMemo(() => {
    return MENU_CATEGORIES.find((cat) => cat.id === activeTab) || MENU_CATEGORIES[0];
  }, [activeTab]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const list: { categoryName: string; item: MenuItem }[] = [];
    MENU_CATEGORIES.forEach((cat) => {
      cat.subcategories.forEach((sub) => {
        sub.items.forEach((item) => {
          if (
            item.name.toLowerCase().includes(q) ||
            (item.description && item.description.toLowerCase().includes(q))
          ) {
            list.push({ categoryName: cat.name, item });
          }
        });
      });
    });
    return list;
  }, [searchQuery]);

  return (
    <section id="menu" aria-label="Restaurant Menu" className={`relative py-[var(--section-space)] ${className ?? ""}`}>
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-3">
          {tag && (
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">{tag}</p>
            </div>
          )}
          <TwoToneSweepTitle
            title={title}
            muted={titleMuted}
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
          />
          {description && (
            <p className="max-w-[38rem] text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Filter Bar & Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {MENU_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id && !searchQuery.trim();
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveTab(cat.id);
                    setSearchQuery("");
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "kit-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search menu & ingredients..."
              className="kit-card h-10 w-full rounded-[var(--radius-button)] pl-9 pr-4 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground/70 outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] uppercase font-bold text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Search Results Mode */}
        {searchQuery.trim() ? (
          <div className="mt-8">
            <p className="text-[length:var(--text-small)] text-muted-foreground mb-6">
              Found <span className="text-foreground font-semibold">{searchResults.length}</span> results matching &quot;{searchQuery}&quot;
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {searchResults.map(({ categoryName, item }, idx) => (
                <div key={`${categoryName}-${item.name}-${idx}`} className="kit-card p-5 flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-accent font-semibold block mb-1">
                        {categoryName}
                      </span>
                      <h4 className="text-[length:var(--text-body-lg)] font-medium text-foreground">{item.name}</h4>
                    </div>
                    <span className="shrink-0 font-semibold text-[length:var(--text-body-lg)] text-accent">{item.price}</span>
                  </div>
                  {item.description && <p className="text-[length:var(--text-body)] text-muted-foreground">{item.description}</p>}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Active Tab Content */
          <div className="mt-8 flex flex-col gap-8">
            {/* Category Banner / Note */}
            {currentCategory.note && (
              <div className="kit-card flex items-center gap-3 p-4 border-l-4 border-accent text-muted-foreground text-[length:var(--text-small)]">
                <Info className="size-5 shrink-0 text-accent" />
                <span>{currentCategory.note}</span>
              </div>
            )}

            {/* Subcategories */}
            <div className="space-y-10">
              {currentCategory.subcategories.map((sub, sIdx) => (
                <div key={sIdx} className="space-y-4">
                  {sub.subtitle && (
                    <div className="border-b border-border/60 pb-2">
                      <h3 className="text-[length:var(--text-h3)] font-medium text-foreground flex items-center gap-2">
                        <span>{sub.subtitle}</span>
                      </h3>
                      {sub.note && <p className="text-[length:var(--text-small)] text-muted-foreground mt-0.5">{sub.note}</p>}
                    </div>
                  )}

                  <div className="grid gap-4 md:grid-cols-2">
                    {sub.items.map((item, iIdx) => (
                      <AppearOnScroll key={`${item.name}-${iIdx}`} variant="fade" delay={iIdx * 0.04}>
                        <div className="kit-card h-full p-5 flex flex-col justify-between gap-3 transition-all hover:border-accent/30">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="text-[length:var(--text-body-lg)] font-medium text-foreground">{item.name}</h4>
                                {item.badge && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-accent/15 text-accent border border-accent/20">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                            </div>
                            <span className="shrink-0 text-[length:var(--text-body-lg)] font-semibold text-accent">{item.price}</span>
                          </div>

                          {item.description && (
                            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">{item.description}</p>
                          )}

                          {item.note && (
                            <div className="mt-2 pt-2 border-t border-border/40 text-[length:var(--text-small)] text-muted-foreground/90 italic">
                              {item.note}
                            </div>
                          )}
                        </div>
                      </AppearOnScroll>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer callout banner */}
        <div className="mt-12 kit-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-[length:var(--text-body-lg)] font-medium text-foreground">Have food allergies or special requests?</h4>
            <p className="text-[length:var(--text-small)] text-muted-foreground">
              Ask your server about custom orders. 3228 US-23 N, Greenbush, MI • Call (989) 739-7659
            </p>
          </div>
          <a
            href="#contact"
            className="btn-primary shrink-0 h-11 px-6 inline-flex items-center justify-center rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium"
          >
            Call or Visit Us
          </a>
        </div>
      </div>
    </section>
  );
}

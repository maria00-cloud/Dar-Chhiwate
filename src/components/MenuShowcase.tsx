import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';

type MenuItem = {
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
};

const categories = [
  'Top des ventes',
  'Assortiment D-delice thai',
  'Plats',
  'Crunchy',
  'Salades',
  'Classic Rolls',
];

const menu: MenuItem[] = [
  { name: 'Bateau 60 Pcs', description: 'Grand assortiment de sushis frais à partager.', price: 599, category: 'Top des ventes', image: '/images/menu-assortment.jpg', popular: true },
  { name: 'Assortiment 48 Pcs', description: '4 pc California cream cheese, 4 pc fresh saumon, 4 pc California aromaki saumon, 4 pc California rolls shakiaki, 6 pc aromaki crevette.', price: 429, category: 'Top des ventes', image: '/images/sushi-platter.jpg', popular: true },
  { name: 'Plats Pad Thai crevettes', description: 'Nouilles thai aux oeufs, ciboulette, cacahuetes, germe de soja et sauce tamarin.', price: 175, category: 'Top des ventes', image: '/images/pad-thai.jpg', popular: true },
  { name: 'Plats Curry Thai', description: 'Riz, lait de coco, curry rouge, poivrons, haricot vert, champignons frais et basilic.', price: 85, category: 'Top des ventes', image: '/images/thai-curry.jpg' },

  { name: 'Assortiment saumon 100% - 100 Pcs', description: 'Assortiment généreux entièrement composé de saumon.', price: 390, category: 'Assortiment D-delice thai', image: '/images/menu-assortment.jpg' },
  { name: 'Assortiment 30 Pcs', description: 'Sashimi, spéciaux, fry rolls, maki, California et nigiri.', price: 320, category: 'Assortiment D-delice thai', image: '/images/sushi-platter.jpg' },
  { name: 'Assortiment 21 Pcs', description: '4 pc California ebi fry, 5 pc California cream cheese, 4 pc California saumon épicé, 4 pc furai roll saumon et 4 nigiri.', price: 279, category: 'Assortiment D-delice thai', image: '/images/menu-rolls.jpg' },
  { name: 'Assortiment 20 Pcs', description: 'Spéciaux, fry rolls, maki et California.', price: 210, category: 'Assortiment D-delice thai', image: '/images/sushi-platter.jpg' },
  { name: 'Sandwich sushi saumon', description: 'Sandwich de riz garni de saumon frais.', price: 95, category: 'Assortiment D-delice thai', image: '/images/menu-rolls.jpg' },

  { name: 'Pad Thai crevettes', description: 'Nouilles thai aux oeufs, ciboulette, cacahuetes, germe de soja et sauce tamarin aux crevettes.', price: 175, category: 'Plats', image: '/images/pad-thai.jpg', popular: true },
  { name: 'Nouilles Sautees', description: 'Carottes, oignons, courgettes, champignons noirs, choux, brocoli, gambas et poulet vegetarien.', price: 165, category: 'Plats', image: '/images/pad-thai.jpg' },
  { name: 'Pad Thai poulet', description: 'Nouilles thai aux oeufs, ciboulette, cacahuetes, germe de soja et sauce tamarin au poulet.', price: 165, category: 'Plats', image: '/images/pad-thai.jpg' },
  { name: 'Plateau Sate', description: 'Servi avec riz sate, poulet sate, crevettes sate et fruits de mer.', price: 96, category: 'Plats', image: '/images/thai-curry.jpg' },
  { name: 'D-delice Thai Chicken', description: 'Poulet pane, sauce curry ciboulette, germe de soja et legumes croquants.', price: 95, category: 'Plats', image: '/images/thai-curry.jpg' },
  { name: 'Wok', description: 'Servi avec riz, sauce aux choix, basilic epice, noix de cajou et gingembre.', price: 90, category: 'Plats', image: '/images/pad-thai.jpg' },
  { name: 'Curry Thai', description: 'Servi avec riz, lait de coco, curry rouge, poivrons, haricot vert, champignons frais et basilic.', price: 85, category: 'Plats', image: '/images/thai-curry.jpg', popular: true },
  { name: 'Vegetarien', description: 'Nouilles de riz, germe de soja, carotte, ciboulette, tofu, oeufs et sauce tamarin.', price: 60, category: 'Plats', image: '/images/menu-salad.jpg' },
  { name: 'Extras', description: 'Riz vinaigre ou riz nature.', price: 15, category: 'Plats', image: '/images/thai-curry.jpg' },

  { name: 'Crunchy Saumon', description: 'Saumon, cheese, choga, tobiko, servis par 6 pieces.', price: 55, category: 'Crunchy', image: '/images/menu-crunchy.jpg' },
  { name: 'Crunchy Ebi Avocat', description: 'Crevette, cheese, tobiko, avocat, servis par 6 pieces.', price: 55, category: 'Crunchy', image: '/images/menu-crunchy.jpg' },
  { name: 'Crunchy Maki Gratine', description: 'Saumon, tobiko, mozzarella, servis par 6 pieces.', price: 55, category: 'Crunchy', image: '/images/menu-crunchy.jpg' },
  { name: 'Crunchy Ebi Tempura', description: 'Ebi tempura, tanoki, shichimi, servis par 6 pieces.', price: 55, category: 'Crunchy', image: '/images/menu-crunchy.jpg' },
  { name: 'Crunchy Tartare Gratine', description: 'Saumon, mozzarella, tobiko, servis par 6 pieces.', price: 55, category: 'Crunchy', image: '/images/menu-crunchy.jpg' },
  { name: 'Crunchy Ebi Fry', description: 'Crevettes, cheese, tobiko, servis par 6 pieces.', price: 55, category: 'Crunchy', image: '/images/menu-crunchy.jpg' },

  { name: 'Umi Salade', description: 'Saumon, crevette, choux, avocat, surimi et carotte.', price: 95, category: 'Salades', image: '/images/menu-salad.jpg' },
  { name: 'Udon Salade', description: 'Udon, legumes croquants, saumon, crevettes, surimi, avocat et tomate cerise.', price: 85, category: 'Salades', image: '/images/menu-salad.jpg', popular: true },
  { name: 'Exotique Salade', description: 'Legumes croquants, crevettes, surimi et mangue.', price: 55, category: 'Salades', image: '/images/menu-salad.jpg' },
  { name: 'Salade de Choux', description: 'Choux et carottes.', price: 45, category: 'Salades', image: '/images/menu-salad.jpg' },

  { name: 'Cream Cheese', description: 'Cheese, saumon, surimi, avocat, tobiko, servis par 4 pieces.', price: 60, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Bling Salmon', description: 'Epinards tempura, saumon epice, poireau, sesame, servis par 4 pieces.', price: 49, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Bling Tuna', description: 'Epinards tempura, thon epice, poireau, sesame, servis par 4 pieces.', price: 49, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Rainbow', description: 'Crabe, avocat, ciboulette, anguille, tobiko, servis par 4 pieces.', price: 49, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Red Roll', description: 'Ebi fry, avocat, cheese, tobiko, servis par 4 pieces.', price: 39, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Saumon Avocat', description: 'Saumon, avocat, cheese, sesame, servis par 4 pieces.', price: 35, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Saumon Cuit', description: 'Saumon cuit, avocat, tobiko, servis par 4 pieces.', price: 35, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Ebi Fry', description: 'Ebi fry, avocat, ciboulette, servis par 4 pieces.', price: 35, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Veggie Roll', description: 'Concombre, salade, cheese, mangue, roquette, avocat, servis par 4 pieces.', price: 35, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
  { name: 'Classic Roll', description: 'Surimi, concombre, avocat, tobiko, sesame, servis par 4 pieces.', price: 30, category: 'Classic Rolls', image: '/images/menu-rolls.jpg' },
];

const money = (value: number) => `MAD ${value.toFixed(2).replace('.', ',')}`;

export default function MenuShowcase() {
  const [active, setActive] = useState(categories[0]);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const items = useMemo(() => menu.filter((item) => item.category === active), [active]);
  const cartItems = menu.filter((item) => cart[item.name]);
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * cart[item.name], 0);

  const change = (name: string, delta: number) => {
    setCart((current) => {
      const next = Math.max(0, (current[name] || 0) + delta);
      const updated = { ...current, [name]: next };
      if (!next) delete updated[name];
      return updated;
    });
  };

  return (
    <section id="menu" className="bg-[#f7f4ee] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-700">La carte D-Delice</span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-stone-950 md:text-6xl">Choisissez selon vos envies</h2>
            <p className="mt-4 max-w-xl text-stone-600">Recettes thai, assortiments de sushi et rolls prepares a la commande.</p>
          </div>
          <button onClick={() => setCartOpen(true)} className="relative flex w-fit items-center gap-3 rounded-full bg-stone-950 px-6 py-3.5 font-semibold text-white transition hover:bg-rose-700">
            <ShoppingBag className="h-5 w-5" /> Votre commande
            {count > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-rose-600 px-1.5 text-xs">{count}</span>}
          </button>
        </div>

        <div className="sticky top-[68px] z-20 -mx-6 mb-10 overflow-x-auto border-y border-stone-200 bg-[#f7f4ee]/95 px-6 backdrop-blur-md [scrollbar-width:none]">
          <div className="flex min-w-max gap-7">
            {categories.map((category) => (
              <button key={category} onClick={() => setActive(category)} className={`relative py-5 text-sm font-bold transition ${active === category ? 'text-rose-700' : 'text-stone-500 hover:text-stone-900'}`}>
                {category}
                {active === category && <motion.span layoutId="menu-tab" className="absolute inset-x-0 bottom-0 h-0.5 bg-rose-700" />}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid gap-x-12 gap-y-5 md:grid-cols-2">
            {items.map((item, index) => (
              <motion.article key={item.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.035 }} className="group grid grid-cols-[1fr_112px] gap-5 border-b border-stone-200 py-5 sm:grid-cols-[1fr_140px]">
                <div className="flex min-w-0 flex-col py-1">
                  <div className="flex items-start gap-2">
                    <h3 className="text-lg font-semibold text-stone-900">{item.name}</h3>
                    {item.popular && <span className="mt-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">Populaire</span>}
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-500">{item.description}</p>
                  <strong className="mt-auto pt-4 text-base text-stone-950">{money(item.price)}</strong>
                </div>
                <div className="relative h-32 overflow-hidden rounded-2xl bg-stone-200">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <button onClick={() => change(item.name, 1)} aria-label={`Ajouter ${item.name}`} className="absolute bottom-2 right-2 grid h-10 w-10 place-items-center rounded-full bg-rose-600 text-white shadow-lg transition hover:scale-105 hover:bg-rose-700">
                    {cart[item.name] ? <span className="text-sm font-bold">{cart[item.name]}</span> : <Plus className="h-5 w-5" />}
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {cartOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)}>
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28 }} onClick={(e) => e.stopPropagation()} className="ml-auto flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-stone-200 pb-5">
                <div><p className="text-xs font-bold uppercase tracking-widest text-rose-700">D-Delice</p><h3 className="text-2xl font-bold text-stone-950">Votre commande</h3></div>
                <button onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-stone-100"><X className="h-5 w-5" /></button>
              </div>
              <div className="flex-1 overflow-y-auto py-5">
                {!cartItems.length ? <div className="grid h-full place-content-center text-center text-stone-400"><ShoppingBag className="mx-auto mb-3 h-10 w-10" /><p>Votre commande est vide.</p></div> : cartItems.map((item) => (
                  <div key={item.name} className="flex gap-4 border-b border-stone-100 py-4">
                    <img src={item.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1"><p className="truncate font-semibold text-stone-900">{item.name}</p><p className="text-sm text-stone-500">{money(item.price)}</p></div>
                    <div className="flex items-center gap-2"><button onClick={() => change(item.name, -1)} className="grid h-7 w-7 place-items-center rounded-full bg-stone-100"><Minus className="h-3.5 w-3.5" /></button><span className="w-4 text-center text-sm font-bold">{cart[item.name]}</span><button onClick={() => change(item.name, 1)} className="grid h-7 w-7 place-items-center rounded-full bg-stone-900 text-white"><Plus className="h-3.5 w-3.5" /></button></div>
                  </div>
                ))}
              </div>
              <div className="border-t border-stone-200 pt-5">
                <div className="mb-5 flex justify-between text-lg font-bold"><span>Total</span><span>{money(total)}</span></div>
                <button disabled={!count} className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-600 py-4 font-bold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:bg-stone-300"><Check className="h-5 w-5" />Valider la commande</button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Users,
  CalendarDays,
  Clock,
  User,
  Phone,
  Mail,
  MessageSquare,
  Check,
  ChevronLeft,
  ChevronRight,
  UtensilsCrossed,
  Cake,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Types & données                                                    */
/* ------------------------------------------------------------------ */

export type Reservation = {
  guests: number;
  date: string; // ISO yyyy-mm-dd
  time: string;
  area: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  occasion: string;
  notes: string;
};

const emptyReservation: Reservation = {
  guests: 2,
  date: '',
  time: '',
  area: 'Salle aux lustres',
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  occasion: 'Aucune',
  notes: '',
};

const LUNCH_SLOTS = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30'];
const DINNER_SLOTS = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];

// créneaux considérés comme très demandés
const BUSY_SLOTS = ['13:00', '20:00', '20:30'];

const AREAS = [
  { id: 'Salle aux lustres', label: 'Salle aux lustres', icon: UtensilsCrossed, desc: 'Plafond & lumières scintillantes' },
  { id: 'Banquettes fleuries', label: 'Banquettes fleuries', icon: Sparkles, desc: 'Grande banquette & tables' },
  { id: 'Salon privé', label: 'Salon privé', icon: Users, desc: 'À partir de 6 pers.' },
];

const OCCASIONS = ['Aucune', 'Anniversaire', 'Dîner romantique', 'Repas d’affaires', 'Célébration familiale'];

const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const MONTHS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const prettyDate = (iso: string) => {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return `${WEEKDAYS[(d.getDay() + 6) % 7]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

/** Génère les 14 prochains jours pour la bande de dates rapide */
const nextDays = (count = 14) => {
  const out: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    out.push(d);
  }
  return out;
};

/* ------------------------------------------------------------------ */
/*  Composant principal                                                */
/* ------------------------------------------------------------------ */

export default function ReservationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Reservation>(emptyReservation);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const days = useMemo(() => nextDays(14), []);

  // Réinitialise à la fermeture
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setStep(1);
        setData(emptyReservation);
        setErrors({});
        setConfirmed(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Bloque le scroll du body
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Fermeture au clavier
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const update = <K extends keyof Reservation>(key: K, value: Reservation[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  /* ------------------------- Validation ------------------------- */

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!data.date) e.date = 'Veuillez choisir une date';
    if (!data.time) e.time = 'Veuillez choisir une heure';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    if (!data.firstName.trim()) e.firstName = 'Prénom requis';
    if (!data.lastName.trim()) e.lastName = 'Nom requis';
    if (!data.phone.trim()) e.phone = 'Téléphone requis';
    else if (!/^[+\d][\d\s().-]{7,}$/.test(data.phone.trim())) e.phone = 'Numéro invalide';
    if (data.email.trim() && !/^\S+@\S+\.\S+$/.test(data.email.trim())) e.email = 'Email invalide';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep((s) => Math.min(s + 1, 3));
  };

  const back = () => setStep((s) => Math.max(s - 1, 1));

  const submit = () => {
    const ref =
      'DD-' +
      Math.random().toString(36).slice(2, 6).toUpperCase() +
      String(new Date().getFullYear()).slice(2);
    setBookingRef(ref);
    setConfirmed(true);
  };

  if (!open) return null;

  /* ------------------------------------------------------------------ */

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 40, opacity: 0, scale: 0.98 }}
          transition={{ type: 'spring', damping: 26, stiffness: 260 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full sm:max-w-3xl max-h-[95vh] overflow-hidden bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col"
        >
          {/* ---------------- Header ---------------- */}
          <div className="relative bg-gradient-to-r from-rose-700 via-rose-600 to-amber-600 px-6 sm:px-8 py-6 shrink-0">
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:22px_22px]" />
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center text-white transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <CalendarDays className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white text-xl sm:text-2xl font-bold leading-tight">
                  Réserver une table
                </h3>
                <p className="text-white/80 text-sm">D-Delice Thaï & Asian · Marrakech</p>
              </div>
            </div>

            {/* Stepper */}
            {!confirmed && (
              <div className="relative flex items-center gap-2 mt-6">
                {[
                  { n: 1, label: 'Date & heure' },
                  { n: 2, label: 'Vos informations' },
                  { n: 3, label: 'Confirmation' },
                ].map((s, i) => (
                  <div key={s.n} className="flex items-center flex-1 last:flex-none">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          step > s.n
                            ? 'bg-white text-rose-600'
                            : step === s.n
                            ? 'bg-white text-rose-600 ring-4 ring-white/30'
                            : 'bg-white/25 text-white/80'
                        }`}
                      >
                        {step > s.n ? <Check className="w-4 h-4" /> : s.n}
                      </div>
                      <span
                        className={`hidden sm:block text-xs font-medium ${
                          step >= s.n ? 'text-white' : 'text-white/60'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                    {i < 2 && (
                      <div className="flex-1 h-0.5 mx-2 sm:mx-3 bg-white/25 rounded overflow-hidden">
                        <motion.div
                          initial={false}
                          animate={{ width: step > s.n ? '100%' : '0%' }}
                          className="h-full bg-white"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ---------------- Body ---------------- */}
          <div className="overflow-y-auto px-6 sm:px-8 py-6 flex-1">
            <AnimatePresence mode="wait">
              {/* ===================== CONFIRMÉ ===================== */}
              {confirmed ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12, delay: 0.1 }}
                    className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-5"
                  >
                    <CheckCircle2 className="w-11 h-11 text-green-600" />
                  </motion.div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">Réservation confirmée&nbsp;!</h4>
                  <p className="text-gray-600 mb-6">
                    Merci {data.firstName}, votre table vous attend. Un SMS de confirmation a été envoyé au{' '}
                    <span className="font-medium text-gray-800">{data.phone}</span>.
                  </p>

                  <div className="text-left bg-stone-50 border border-stone-200 rounded-2xl p-5 max-w-md mx-auto">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200">
                      <span className="text-sm text-gray-500">Référence</span>
                      <span className="font-mono font-bold text-rose-600">{bookingRef}</span>
                    </div>
                    <SummaryRows data={data} />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center mt-7">
                    <button
                      onClick={onClose}
                      className="px-7 py-3 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors"
                    >
                      Terminer
                    </button>
                    <button
                      onClick={() => {
                        setConfirmed(false);
                        setStep(1);
                        setData(emptyReservation);
                      }}
                      className="px-7 py-3 rounded-full border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </motion.div>
              ) : step === 1 ? (
                /* ===================== ÉTAPE 1 ===================== */
                <motion.div
                  key="s1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Nombre de personnes */}
                  <Field
                    icon={Users}
                    label="Nombre de personnes"
                    hint="Plus de 12 convives ? Appelez-nous au 05 25 33 32 31"
                  >
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <button
                          key={n}
                          onClick={() => update('guests', n)}
                          className={`w-12 h-12 rounded-xl font-semibold transition-all ${
                            data.guests === n
                              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 scale-105'
                              : 'bg-stone-100 text-gray-700 hover:bg-stone-200'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                      <div className="flex items-center gap-2 bg-stone-100 rounded-xl px-2">
                        <button
                          onClick={() => update('guests', Math.max(1, data.guests - 1))}
                          className="w-8 h-8 rounded-lg bg-white text-gray-700 font-bold hover:bg-rose-50"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-semibold text-gray-800">{data.guests}</span>
                        <button
                          onClick={() => update('guests', Math.min(12, data.guests + 1))}
                          className="w-8 h-8 rounded-lg bg-white text-gray-700 font-bold hover:bg-rose-50"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </Field>

                  {/* Date */}
                  <Field icon={CalendarDays} label="Jour de la réservation" error={errors.date}>
                    <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 [scrollbar-width:thin]">
                      {days.map((d, i) => {
                        const iso = toISO(d);
                        const active = data.date === iso;
                        return (
                          <button
                            key={iso}
                            onClick={() => update('date', iso)}
                            className={`shrink-0 w-16 py-3 rounded-2xl border-2 transition-all ${
                              active
                                ? 'border-rose-600 bg-rose-600 text-white shadow-lg shadow-rose-600/25'
                                : 'border-stone-200 bg-white text-gray-700 hover:border-rose-300'
                            }`}
                          >
                            <div className={`text-[11px] uppercase ${active ? 'text-white/80' : 'text-gray-400'}`}>
                              {i === 0 ? "Auj." : i === 1 ? 'Dem.' : WEEKDAYS[(d.getDay() + 6) % 7]}
                            </div>
                            <div className="text-lg font-bold leading-tight">{d.getDate()}</div>
                            <div className={`text-[11px] ${active ? 'text-white/80' : 'text-gray-400'}`}>
                              {MONTHS[d.getMonth()].slice(0, 4)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="text-sm text-gray-500">Ou choisir une date :</span>
                      <input
                        type="date"
                        min={toISO(new Date())}
                        value={data.date}
                        onChange={(e) => update('date', e.target.value)}
                        className="px-3 py-2 rounded-xl border border-stone-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                  </Field>

                  {/* Heure */}
                  <Field icon={Clock} label="Heure d’arrivée" error={errors.time}>
                    <div className="space-y-4">
                      {[
                        { title: 'Déjeuner', slots: LUNCH_SLOTS },
                        { title: 'Dîner', slots: DINNER_SLOTS },
                      ].map((group) => (
                        <div key={group.title}>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                            {group.title}
                          </p>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            {group.slots.map((t) => {
                              const active = data.time === t;
                              const busy = BUSY_SLOTS.includes(t);
                              return (
                                <button
                                  key={t}
                                  onClick={() => update('time', t)}
                                  className={`relative py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                                    active
                                      ? 'border-rose-600 bg-rose-600 text-white shadow-md shadow-rose-600/25'
                                      : 'border-stone-200 bg-white text-gray-700 hover:border-rose-300'
                                  }`}
                                >
                                  {t}
                                  {busy && !active && (
                                    <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-white" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                      <p className="flex items-center gap-2 text-xs text-gray-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        Créneaux très demandés · durée de table : 1h45
                      </p>
                    </div>
                  </Field>

                  {/* Espace */}
                  <Field icon={UtensilsCrossed} label="Préférence d’espace">
                    <div className="grid sm:grid-cols-3 gap-3">
                      {AREAS.map((a) => {
                        const active = data.area === a.id;
                        const disabled = a.id === 'Salon privé' && data.guests < 6;
                        return (
                          <button
                            key={a.id}
                            disabled={disabled}
                            onClick={() => update('area', a.id)}
                            className={`text-left p-4 rounded-2xl border-2 transition-all ${
                              disabled
                                ? 'border-stone-100 bg-stone-50 opacity-50 cursor-not-allowed'
                                : active
                                ? 'border-rose-600 bg-rose-50'
                                : 'border-stone-200 bg-white hover:border-rose-300'
                            }`}
                          >
                            <a.icon className={`w-5 h-5 mb-2 ${active ? 'text-rose-600' : 'text-gray-400'}`} />
                            <div className="font-semibold text-sm text-gray-900">{a.label}</div>
                            <div className="text-xs text-gray-500">{a.desc}</div>
                          </button>
                        );
                      })}
                    </div>
                  </Field>
                </motion.div>
              ) : step === 2 ? (
                /* ===================== ÉTAPE 2 ===================== */
                <motion.div
                  key="s2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Rappel */}
                  <div className="flex flex-wrap items-center gap-2 p-3 bg-rose-50 border border-rose-100 rounded-2xl">
                    <Pill icon={Users} text={`${data.guests} pers.`} />
                    <Pill icon={CalendarDays} text={prettyDate(data.date)} />
                    <Pill icon={Clock} text={data.time} />
                    <button
                      onClick={() => setStep(1)}
                      className="ml-auto text-sm font-semibold text-rose-600 hover:text-rose-700"
                    >
                      Modifier
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input
                      icon={User}
                      label="Prénom"
                      required
                      value={data.firstName}
                      onChange={(v) => update('firstName', v)}
                      placeholder="Amina"
                      error={errors.firstName}
                    />
                    <Input
                      icon={User}
                      label="Nom"
                      required
                      value={data.lastName}
                      onChange={(v) => update('lastName', v)}
                      placeholder="Benali"
                      error={errors.lastName}
                    />
                    <Input
                      icon={Phone}
                      label="Téléphone"
                      required
                      type="tel"
                      value={data.phone}
                      onChange={(v) => update('phone', v)}
                      placeholder="+212 6 12 34 56 78"
                      error={errors.phone}
                    />
                    <Input
                      icon={Mail}
                      label="Email (facultatif)"
                      type="email"
                      value={data.email}
                      onChange={(v) => update('email', v)}
                      placeholder="vous@email.com"
                      error={errors.email}
                    />
                  </div>

                  <Field icon={Cake} label="Occasion spéciale">
                    <div className="flex flex-wrap gap-2">
                      {OCCASIONS.map((o) => (
                        <button
                          key={o}
                          onClick={() => update('occasion', o)}
                          className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                            data.occasion === o
                              ? 'border-rose-600 bg-rose-600 text-white'
                              : 'border-stone-200 bg-white text-gray-600 hover:border-rose-300'
                          }`}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field icon={MessageSquare} label="Demandes particulières">
                    <textarea
                      rows={3}
                      value={data.notes}
                      onChange={(e) => update('notes', e.target.value)}
                      placeholder="Allergies, chaise haute, table près de la fenêtre, plat sans piment…"
                      className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none"
                    />
                  </Field>
                </motion.div>
              ) : (
                /* ===================== ÉTAPE 3 ===================== */
                <motion.div
                  key="s3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">Vérifiez votre réservation</h4>
                    <p className="text-sm text-gray-500">
                      Merci de contrôler les informations avant de confirmer.
                    </p>
                  </div>

                  <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5">
                    <SummaryRows data={data} showContact />
                  </div>

                  <div className="flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-800">
                      La table est maintenue <strong>15 minutes</strong> après l’heure réservée. Pour annuler,
                      appelez le <strong>05 25 33 32 31</strong>.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ---------------- Footer ---------------- */}
          {!confirmed && (
            <div className="shrink-0 border-t border-stone-200 bg-white px-6 sm:px-8 py-4 flex items-center justify-between gap-3">
              <button
                onClick={step === 1 ? onClose : back}
                className="flex items-center gap-1.5 px-5 py-3 rounded-full text-gray-600 font-semibold hover:bg-stone-100 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                {step === 1 ? 'Annuler' : 'Retour'}
              </button>

              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
                {data.date && data.time && (
                  <>
                    <CalendarDays className="w-4 h-4" />
                    {prettyDate(data.date)} · {data.time} · {data.guests} pers.
                  </>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={step === 3 ? submit : next}
                className="flex items-center gap-1.5 px-7 py-3 rounded-full bg-rose-600 text-white font-semibold hover:bg-rose-700 transition-colors shadow-lg shadow-rose-600/25"
              >
                {step === 3 ? 'Confirmer la réservation' : 'Continuer'}
                {step !== 3 && <ChevronRight className="w-4 h-4" />}
              </motion.button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Sous-composants                                                    */
/* ------------------------------------------------------------------ */

function Field({
  icon: Icon,
  label,
  hint,
  error,
  children,
}: {
  icon: React.ElementType;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-rose-600" />
        <h5 className="font-semibold text-gray-900">{label}</h5>
      </div>
      {children}
      {hint && !error && <p className="mt-2 text-xs text-gray-400">{hint}</p>}
      {error && (
        <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}

function Input({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
  error,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-1.5">
        {label} {required && <span className="text-rose-600">*</span>}
      </label>
      <div className="relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
            error
              ? 'border-red-300 focus:ring-red-400 bg-red-50/40'
              : 'border-stone-200 focus:ring-rose-500'
          }`}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}

function Pill({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full text-sm font-medium text-gray-700 border border-rose-100">
      <Icon className="w-3.5 h-3.5 text-rose-600" />
      {text}
    </span>
  );
}

function SummaryRows({ data, showContact }: { data: Reservation; showContact?: boolean }) {
  const rows: Array<[React.ElementType, string, string]> = [
    [User, 'Nom', `${data.firstName} ${data.lastName}`.trim() || '—'],
    [Users, 'Personnes', `${data.guests} ${data.guests > 1 ? 'convives' : 'convive'}`],
    [CalendarDays, 'Jour', prettyDate(data.date) || '—'],
    [Clock, 'Heure', data.time || '—'],
    [UtensilsCrossed, 'Espace', data.area],
  ];
  if (showContact) {
    rows.push([Phone, 'Téléphone', data.phone || '—']);
    if (data.email) rows.push([Mail, 'Email', data.email]);
  }
  if (data.occasion && data.occasion !== 'Aucune') rows.push([Cake, 'Occasion', data.occasion]);
  if (data.notes.trim()) rows.push([MessageSquare, 'Notes', data.notes.trim()]);

  return (
    <div className="space-y-3">
      {rows.map(([Icon, label, value]) => (
        <div key={label} className="flex items-start gap-3">
          <Icon className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
          <span className="text-sm text-gray-500 w-24 shrink-0">{label}</span>
          <span className="text-sm font-semibold text-gray-900 flex-1 break-words">{value}</span>
        </div>
      ))}
    </div>
  );
}

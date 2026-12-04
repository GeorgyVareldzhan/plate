/**
 * "Share day": an image of the day menu with portions — e.g. to send to whoever is cooking.
 *
 * Drawn on a canvas and handed straight to the system share sheet. Everything runs synchronously in the
 * tap handler: Safari allows navigator.share() only right after a user gesture.
 */
import { itemPortion, sumNutrition, targetStatus, targetProgress } from './calc.js';
import { fmt0, fmt1 } from './dom.js';
import { t, macrosLine } from './i18n.js';
import { productIcon, renderIcon, mlDensity } from './icons.js';
import { pieceGramsOf, isDish, eatenGrams } from './items.js';
import { wholeNote } from './refuse.js';
import { fullName } from './variants.js';
import { MACRO_KEYS, NUTRIENT, STATUS, UNIT } from './constants.js';

// Preload the logo so it is ready by the time of the tap
const logo = new Image();
logo.src = 'icons/icon-192.png';

const W = 1080;
const PAD = 56;
const CARD_X = PAD;
const CARD_W = W - PAD * 2;
const ROW_H = 118;
const NEST = 44; // indent of a cooked dish's products under the dish
const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif';
const EMOJI_FONT = '"Apple Color Emoji", "Noto Color Emoji", "Segoe UI Emoji", sans-serif';

// Always light theme: the image must be readable in any messenger
const C = {
  bg: '#f2f2f7', card: '#ffffff', text: '#000000', muted: '#6e6e73', sep: '#e5e5ea', tileBg: '#f2f2f7',
  ok: '#248a3d', bad: '#ff3b30', neutral: '#000000',
};

const font = (size, weight = 400) => `${weight} ${size}px ${FONT}`;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Truncate a string with an ellipsis to fit the width
 */
function fit(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }
  let s = text;
  while (s.length > 1 && ctx.measureText(`${s}…`).width > maxWidth) {
    s = s.slice(0, -1);
  }
  return `${s.trimEnd()}…`;
}

/**
 * Word-wrap a string into 2 lines to fit the width; the second gets an ellipsis if space runs out
 */
function wrap2(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) {
    return [text];
  }
  const words = text.split(' ');
  let first = '';
  for (const word of words) {
    const next = first ? `${first} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth) {
      break;
    }
    first = next;
  }
  if (!first) {
    return [fit(ctx, text, maxWidth)];
  }
  return [first, fit(ctx, text.slice(first.length).trim(), maxWidth)];
}

/**
 * Quantity in the form convenient for measuring: "3 pcs · 165 g", "250 g" or "330 ml"
 */
function amountText(item, product) {
  const grams = `${fmt0.format(item.grams)} ${t('unit.g')}`;
  const note = wholeNote(item, product) ? ` ${t(wholeNote(item, product))}` : '';
  const density = mlDensity(product);
  const ml = density ? `${fmt0.format(item.grams / density)} ${t('unit.ml')}` : grams;
  if (item.unit === UNIT.PCS && pieceGramsOf(product)) {
    return `${fmt1.format(item.grams / pieceGramsOf(product))} ${t('unit.pcs')} · ${grams}${note}`;
  }
  const amount = item.unit !== UNIT.G && density ? ml : grams;
  return amount + note;
}

/**
 * Red → orange → green as in the app (see progressStyle in ui.js)
 */
function progressColor(progress) {
  const stops = [[255, 59, 48], [201, 52, 0], [36, 138, 61]];
  const [a, b, k] = progress < 0.5 ? [stops[0], stops[1], progress * 2] : [stops[1], stops[2], progress * 2 - 1];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
}

const statusColor = (status) => (status === STATUS.OK ? C.ok : status === STATUS.BAD ? C.bad : C.neutral);

/**
 * Draw the day card.
 * day — { targets, meals }, productsById — Map, date — date label ("Saturday, 22 November 2026"),
 * kcalTarget — calorie target with carry-over (defaults to the day's own target).
 */
export function renderDayImage({ day, productsById, date, kcalTarget }) {
  const meals = day.meals
    .map((meal, index) => ({ index, items: meal.items.filter((i) => isDish(i) || i.grams > 0) }))
    .filter((m) => m.items.length);

  const HEADER_H = 200;
  const SUMMARY_H = 280;
  const MEAL_HEAD_H = 84;
  const FOOTER_H = 110;
  const LINE2_H = 46; // extra row height when the name wraps to 2 lines

  // Lay out rows up front: long names wrap and the row gets taller
  const measure = document.createElement('canvas').getContext('2d');
  // A row: icon, name, quantity and its nutrition line (none for a cooked dish's products — the dish has it)
  const layout = ({ icon, name, amount, nutrition, nested = false }) => {
    measure.font = font(44, 700);
    const aw = measure.measureText(amount).width;
    measure.font = font(38, 500);
    const x = 128 + (nested ? NEST : 0);
    const textW = CARD_W - x - 36 - aw - 24;
    const lines = wrap2(measure, name, textW);
    return { icon, amount, nutrition, nested, x, aw, textW, lines, h: ROW_H + (lines.length - 1) * LINE2_H };
  };
  const productRow = (item, nested) => {
    const product = productsById.get(item.productId);
    return layout({
      icon: productIcon(product ?? { name: '' }),
      name: product ? fullName(product, t) : t('product.deleted'),
      amount: amountText(item, product),
      nutrition: product && !nested ? itemPortion(item, product) : null,
      nested,
    });
  };
  for (const meal of meals) {
    meal.rows = meal.items.flatMap((item) => (isDish(item)
      ? [
        layout({
          icon: productIcon({ name: item.name }),
          name: item.name.trim() || t('mealDish.untitled'),
          amount: `${fmt0.format(eatenGrams(item))} ${t('unit.g')}`,
          nutrition: sumNutrition([item], productsById),
        }),
        ...item.items.map((i) => productRow(i, true)),
      ]
      : [productRow(item, false)]));
    meal.h = meal.rows.reduce((sum, r) => sum + r.h, 0);
  }
  const mealsH = meals.reduce((sum, m) => sum + MEAL_HEAD_H + m.h + 40, 0);
  const H = HEADER_H + SUMMARY_H + (meals.length ? mealsH : 160) + FOOTER_H;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  // --- Header: logo, app name, date
  let y = PAD;
  if (logo.complete && logo.naturalWidth) {
    ctx.save();
    roundRect(ctx, PAD, y, 88, 88, 20);
    ctx.clip();
    ctx.drawImage(logo, PAD, y, 88, 88);
    ctx.restore();
  }
  ctx.fillStyle = C.text;
  ctx.font = font(46, 700);
  ctx.fillText(t('app.name'), PAD + 112, y + 40);
  ctx.fillStyle = C.muted;
  ctx.font = font(34, 400);
  ctx.fillText(fit(ctx, date, CARD_W - 112), PAD + 112, y + 84);
  y = HEADER_H;

  // --- Day total
  const sum = sumNutrition(day.meals.flatMap((m) => m.items), productsById);
  const targets = { ...day.targets, kcal: kcalTarget ?? day.targets?.kcal };
  roundRect(ctx, CARD_X, y, CARD_W, SUMMARY_H - 40, 28); // 240
  ctx.fillStyle = C.card;
  ctx.fill();

  ctx.fillStyle = statusColor(targetStatus(NUTRIENT.KCAL, sum.kcal, targets.kcal));
  ctx.font = font(76, 700);
  const kcalText = fmt0.format(sum.kcal);
  ctx.fillText(kcalText, CARD_X + 40, y + 104);
  const kcalW = ctx.measureText(kcalText).width;
  ctx.fillStyle = C.muted;
  ctx.font = font(36, 400);
  ctx.fillText(` ${targets.kcal ? t('summary.ofKcal', { value: fmt0.format(targets.kcal) }) : t('unit.kcal')}`, CARD_X + 40 + kcalW, y + 104);

  const macros = MACRO_KEYS.map((key) => [key, t(`macro.${key}`)]);
  const colW = (CARD_W - 80) / 3;
  macros.forEach(([key, label], i) => {
    const x = CARD_X + 40 + i * colW;
    ctx.fillStyle = C.muted;
    ctx.font = font(28, 500);
    ctx.fillText(label, x, y + 170);
    const progress = targetProgress(key, sum[key], targets[key]);
    ctx.fillStyle = progress == null ? statusColor(targetStatus(key, sum[key], targets[key])) : progressColor(progress);
    ctx.font = font(36, 700);
    const v = fmt0.format(sum[key]);
    ctx.fillText(v, x, y + 216);
    if (targets[key]) {
      const vw = ctx.measureText(v).width;
      ctx.fillStyle = C.muted;
      ctx.font = font(28, 400);
      ctx.fillText(` / ${fmt0.format(targets[key])} ${t('unit.g')}`, x + vw, y + 216);
    }
  });
  y += SUMMARY_H;

  // --- Meals
  if (!meals.length) {
    ctx.fillStyle = C.muted;
    ctx.font = font(36, 400);
    ctx.fillText(t('share.empty'), CARD_X + 8, y + 60);
    y += 160;
  }

  for (const meal of meals) {
    const mt = sumNutrition(meal.items, productsById);
    ctx.fillStyle = C.text;
    ctx.font = font(44, 700);
    ctx.fillText(t('meal.title', { n: meal.index + 1 }), CARD_X + 8, y + 52);
    ctx.fillStyle = C.muted;
    ctx.font = font(32, 400);
    const mk = `${fmt0.format(mt.kcal)} ${t('unit.kcal')}`;
    ctx.fillText(mk, CARD_X + CARD_W - 8 - ctx.measureText(mk).width, y + 52);
    y += MEAL_HEAD_H;

    const cardH = meal.h;
    roundRect(ctx, CARD_X, y, CARD_W, cardH, 28);
    ctx.fillStyle = C.card;
    ctx.fill();

    let ry = y;
    meal.rows.forEach((row, i) => {
      const { icon, amount, nutrition, x, aw, textW, lines, h } = row;
      const extra = h - ROW_H; // offset for the second line of the name
      if (i) {
        ctx.fillStyle = C.sep;
        ctx.fillRect(CARD_X + x, ry, CARD_W - x, 2);
      }
      // icon
      roundRect(ctx, CARD_X + x - 96, ry + 23 + extra / 2, 72, 72, 18);
      ctx.fillStyle = C.tileBg;
      ctx.fill();
      ctx.font = `44px ${EMOJI_FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(renderIcon(icon), CARD_X + x - 60, ry + 75 + extra / 2);
      ctx.textAlign = 'left';

      // quantity — large, on the right
      ctx.fillStyle = C.text;
      ctx.font = font(44, 700);
      ctx.fillText(amount, CARD_X + CARD_W - 36 - aw, ry + 74 + extra / 2);

      // name (1–2 lines) and calories
      const textX = CARD_X + x;
      ctx.fillStyle = C.text;
      ctx.font = font(38, 500);
      lines.forEach((line, li) => ctx.fillText(line, textX, ry + 56 + li * LINE2_H));
      if (nutrition) {
        ctx.fillStyle = C.muted;
        ctx.font = font(28, 400);
        ctx.fillText(fit(ctx, `${fmt0.format(nutrition.kcal)} ${t('unit.kcal')} · ${macrosLine(nutrition)}`, textW), textX, ry + 94 + extra);
      }
      ry += h;
    });
    y += cardH + 40;
  }

  // --- Footer
  ctx.fillStyle = C.muted;
  ctx.font = font(28, 400);
  ctx.textAlign = 'center';
  ctx.fillText(t('share.footer'), W / 2, H - 48);
  ctx.textAlign = 'left';

  return canvas;
}

/**
 * canvas → File synchronously (toBlob is async, but share() must be called right after the tap)
 */
export function canvasToFile(canvas, name) {
  const dataUrl = canvas.toDataURL('image/png');
  const bytes = atob(dataUrl.split(',')[1]);
  const buffer = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    buffer[i] = bytes.charCodeAt(i);
  }
  return new File([buffer], name, { type: 'image/png' });
}

/**
 * System share sheet; if unavailable (desktop), download the file
 */
export function shareFile(file, title) {
  const download = () => {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  if (navigator.canShare?.({ files: [file] })) {
    navigator.share({ files: [file], title }).catch((e) => {
      if (e.name !== 'AbortError') {
        download();
      }
    });
  } else {
    download();
  }
}

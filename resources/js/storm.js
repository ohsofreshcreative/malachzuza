/*--- BURZA - błyskawice w tle całej strony i okładka w hero reagująca na kursor ---*/

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*--- PIORUN ---*/

// Od szerokiej, fioletowej poświaty do ostrego, prawie białego rdzenia.
// scale: krotność grubości, blur: rozmycie w px, color: r g b.
const BOLT_LAYERS = [
  { scale: 20, blur: 110, alpha: 0.3, color: '104 72 255', trunkOnly: true },
  { scale: 7, blur: 32, alpha: 0.42, color: '122 104 255' },
  { scale: 2.6, blur: 10, alpha: 0.7, color: '168 170 255' },
  { scale: 1, blur: 0, alpha: 1, color: '244 243 255' },
];

// Łamana między dwoma punktami: każdy odcinek jest dzielony w losowym miejscu i odchylany w bok.
const jaggedLine = (start, end, spread) => {
  let points = [start, end];

  for (let offset = spread; offset > 1.5; offset *= 0.5) {
    points = points.flatMap((point, index) => {
      if (index === 0) return [point];

      const previous = points[index - 1];
      const dx = point.x - previous.x;
      const dy = point.y - previous.y;
      const length = Math.hypot(dx, dy) || 1;
      const shift = gsap.utils.random(-offset, offset);
      const split = gsap.utils.random(0.35, 0.65);

      return [
        {
          x: previous.x + dx * split - (dy / length) * shift,
          y: previous.y + dy * split + (dx / length) * shift,
        },
        point,
      ];
    });
  }

  return points;
};

const createBolt = (start, end) => {
  const length = Math.hypot(end.x - start.x, end.y - start.y);
  const angle = Math.atan2(end.y - start.y, end.x - start.x);
  const trunk = jaggedLine(start, end, length * 0.1);
  const paths = [{ points: trunk, width: 3, opacity: 1, trunk: true }];

  const addBranch = (parent, parentAngle, branchLength, width, opacity, depth) => {
    const origin = parent[Math.floor(gsap.utils.random(0.08, 0.8) * parent.length)];
    const branchAngle = parentAngle + gsap.utils.random(0.3, 0.8) * gsap.utils.random([-1, 1]);
    const points = jaggedLine(
      origin,
      {
        x: origin.x + Math.cos(branchAngle) * branchLength,
        y: origin.y + Math.sin(branchAngle) * branchLength,
      },
      branchLength * 0.13
    );

    paths.push({ points, width, opacity });

    if (depth === 0) return;
    const twigs = gsap.utils.random(1, 3, 1);
    for (let i = 0; i < twigs; i += 1) {
      addBranch(points, branchAngle, branchLength * gsap.utils.random(0.25, 0.5), width * 0.6, opacity * 0.6, depth - 1);
    }
  };

  // Kilka dłuższych odnóg i więcej krótkich, ledwo widocznych.
  const branches = gsap.utils.random(2, 4, 1);
  for (let i = 0; i < branches; i += 1) {
    addBranch(trunk, angle, length * gsap.utils.random(0.25, 0.45), 1.5, gsap.utils.random(0.4, 0.65), 1);
  }

  const wisps = gsap.utils.random(5, 9, 1);
  for (let i = 0; i < wisps; i += 1) {
    addBranch(trunk, angle, length * gsap.utils.random(0.06, 0.16), 0.9, gsap.utils.random(0.2, 0.4), 0);
  }

  return paths.map((path) => ({ ...path, phase: gsap.utils.random(0, 6) }));
};

// Kształt zwężający się ku końcowi. phase: losowe przesunięcie falowania grubości.
const traceTaper = (context, { points, phase }, width, offsetX) => {
  // Grubość lekko faluje, więc piorun miejscami świeci mocniej.
  const swell = (index) => 1 + 0.4 * Math.sin(index * 0.23 + phase) * Math.sin(index * 0.07 + phase);
  const edge = (side) =>
    points.map((point, index) => {
      const previous = points[Math.max(0, index - 1)];
      const next = points[Math.min(points.length - 1, index + 1)];
      const dx = next.x - previous.x;
      const dy = next.y - previous.y;
      const length = Math.hypot(dx, dy) || 1;
      const half = (width / 2) * (1 - 0.75 * (index / (points.length - 1))) * swell(index) * side;

      return [point.x + offsetX - (dy / length) * half, point.y + (dx / length) * half];
    });

  context.beginPath();
  [...edge(1), ...edge(-1).reverse()].forEach(([x, y]) => context.lineTo(x, y));
  context.closePath();
};

// branchStrength: krycie odnóg względem pnia (0-1).
const drawBolt = (canvas, paths, branchStrength = 1) => {
  const context = canvas.getContext('2d');
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  context.scale(ratio, ratio);

  BOLT_LAYERS.forEach(({ scale, blur, alpha, color, trunkOnly }) => {
    // Poświata to sam cień: kształt leży poza ekranem, a widać tylko jego rozmycie.
    const offsetX = blur ? -window.innerWidth * 3 : 0;

    context.shadowColor = `rgb(${color})`;
    context.shadowBlur = blur * ratio;
    context.shadowOffsetX = -offsetX * ratio;

    paths.forEach((path) => {
      const { points, width, opacity, trunk } = path;
      if (trunkOnly && !trunk) return;

      const first = points[0];
      const last = points[points.length - 1];
      const fill = context.createLinearGradient(first.x + offsetX, first.y, last.x + offsetX, last.y);
      const strength = alpha * opacity * (trunk ? 1 : branchStrength);

      fill.addColorStop(0, `rgb(${color} / ${strength})`);
      fill.addColorStop(0.55, `rgb(${color} / ${strength * 0.8})`);
      fill.addColorStop(1, `rgb(${color} / 0)`);

      context.fillStyle = fill;
      traceTaper(context, path, width * scale, offsetX);
      context.fill();
    });
  });
};

/*--- BŁYSKAWICA ---*/

const initLightning = ({ flash, bolt, rain, cover }) => {
  const light = { value: 0 };
  let lastX = 50;
  let strikesToBolt = gsap.utils.random(2, 3, 1);

  const getCoverRect = () => {
    const rect = cover?.getBoundingClientRect();
    return rect && rect.bottom > 0 && rect.top < window.innerHeight ? rect : null;
  };

  const strike = () => {
    const coverRect = getCoverRect();
    const peak = gsap.utils.random(0.45, 0.65);

    strikesToBolt -= 1;
    const withBolt = Boolean(bolt) && strikesToBolt <= 0;

    let x;
    if (withBolt && coverRect) {
      // Przy widocznym hero piorun bije w okolicy okładki, żeby nie przechodził przez tekst.
      const position = coverRect.left + coverRect.width * gsap.utils.random(0.1, 0.8);
      x = gsap.utils.clamp(5, 95, (position / window.innerWidth) * 100);
    } else {
      // Co najmniej 25% szerokości ekranu od poprzedniego błysku, żeby nie trafiał dwa razy w to samo miejsce.
      x = lastX;
      while (Math.abs(x - lastX) < 25) x = gsap.utils.random(5, 95, 1);
    }
    lastX = x;

    const y = withBolt ? gsap.utils.random(20, 40, 1) : gsap.utils.random(10, 75, 1);
    const size = withBolt ? gsap.utils.random(1, 1.4, 0.05) : gsap.utils.random(0.45, 1.4, 0.05);

    flash.style.setProperty('--flash-x', `${x}%`);
    flash.style.setProperty('--flash-y', `${y}%`);
    flash.style.setProperty('--flash-size', size);

    let boltPaths;
    if (withBolt) {
      const hitX = (x / 100) * window.innerWidth;

      boltPaths = createBolt(
        { x: hitX + window.innerWidth * gsap.utils.random(-0.12, 0.12), y: -20 },
        { x: hitX, y: window.innerHeight * gsap.utils.random(0.6, 0.85) }
      );
      drawBolt(bolt, boltPaths);
      strikesToBolt = gsap.utils.random(2, 4, 1);
    }

    // Okładka łapie tym więcej światła, im bliżej niej i im większy jest błysk.
    let coverLight = 0;
    if (coverRect) {
      const distance = Math.hypot(
        coverRect.left + coverRect.width / 2 - (x / 100) * window.innerWidth,
        coverRect.top + coverRect.height / 2 - (y / 100) * window.innerHeight
      );
      const closeness = gsap.utils.clamp(0, 1, 1 - distance / (window.innerWidth * 0.7));
      coverLight = (0.2 + closeness * 0.8) * Math.min(size, 1.2) * (withBolt ? 1.1 : 0.8);
    }

    const render = () => {
      const { value } = light;
      const visibility = value > 0 ? 'visible' : 'hidden';

      flash.style.opacity = value * peak;
      flash.style.visibility = visibility;

      if (withBolt) {
        bolt.style.opacity = value ** 1.5;
        bolt.style.filter = `blur(${0.5 + (1 - value) * 3}px)`; // gasnąc, rozpływa się w powietrzu
        bolt.style.visibility = visibility;
      }
      if (coverLight) cover.style.filter = value > 0 ? `brightness(${1 + value * coverLight})` : '';
      if (rain) rain.style.filter = value > 0 ? `brightness(${1 + value * 1.5})` : '';
    };

    // Od 1 do 3 mrugnięć; więcej niż 3 na sekundę może wywołać atak u osób z padaczką światłoczułą.
    const flickers = gsap.utils.random(1, 3, 1);
    const timeline = gsap.timeline({ onUpdate: render, onComplete: scheduleStrike });

    timeline.to(light, { value: 1, duration: 0.08 });

    for (let i = 1; i < flickers; i += 1) {
      timeline.to(light, { value: gsap.utils.random(0.15, 0.4), duration: gsap.utils.random(0.08, 0.16) });

      // Kolejne wyładowania biegną już głównie pniem, odnogi prawie gasną.
      if (withBolt && i === 1) timeline.add(() => drawBolt(bolt, boltPaths, 0.25));

      timeline
        .to(light, { value: gsap.utils.random(0.6, 1), duration: gsap.utils.random(0.07, 0.12) });
    }

    timeline.to(light, { value: 0, duration: gsap.utils.random(0.8, 1.5), ease: 'power2.out' });
  };

  // Losowy odstęp w sekundach między błyskami.
  const scheduleStrike = () => gsap.delayedCall(gsap.utils.random(5, 11.5), strike);

  gsap.delayedCall(4, strike);
};

/*--- OKŁADKA ---*/

const initTilt = (hero, cover) => {
  const app = document.getElementById('app');
  const options = { duration: 0.9, ease: 'power3.out' };
  const rotateX = gsap.quickTo(cover, 'rotationX', options);
  const rotateY = gsap.quickTo(cover, 'rotationY', options);
  const moveX = gsap.quickTo(cover, 'x', options);
  const moveY = gsap.quickTo(cover, 'y', options);
  const fog = { x: 0, y: 0 };

  gsap.set(cover, { transformPerspective: 1200 });

  // x i y: położenie kursora od -1 do 1 względem środka ekranu.
  const update = (x, y) => {
    rotateX(y * -10);
    rotateY(x * 15);
    moveX(x * 20);
    moveY(y * 14);

    // Mgła płynie wolniej i w przeciwną stronę, co daje głębię.
    gsap.to(fog, {
      x: x * -30,
      y: y * -20,
      duration: 2,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: () => {
        app.style.setProperty('--fog-x', `${fog.x.toFixed(1)}px`);
        app.style.setProperty('--fog-y', `${fog.y.toFixed(1)}px`);
      },
    });
  };

  hero.addEventListener('pointermove', (event) => {
    update(
      (event.clientX / window.innerWidth) * 2 - 1,
      (event.clientY / window.innerHeight) * 2 - 1
    );
  });
  hero.addEventListener('pointerleave', () => update(0, 0));
};

// Ekrany dotykowe: bez kursora okładka delikatnie się unosi.
const initFloat = (cover) => {
  gsap.to(cover, {
    y: -12,
    rotation: 0.8,
    duration: 4,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
};

/*--- START ---*/

if (typeof gsap !== 'undefined' && !reducedMotion) {
  const flash = document.querySelector('.storm-flash');
  const hero = document.querySelector('.b-content--hero');
  const cover = hero?.querySelector('.order1 .c-picture');

  if (flash) {
    initLightning({
      flash,
      cover,
      bolt: document.querySelector('.storm-bolt'),
      rain: document.querySelector('.storm-rain'),
    });
  }

  if (cover) {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      initTilt(hero, cover);
    } else {
      initFloat(cover);
    }
  }
}

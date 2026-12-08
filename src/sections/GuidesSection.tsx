import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

type Guide = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; text: string }[];
  do: string;
  avoid: string;
};

const guides: Guide[] = [
  {
    slug: 'knee-sleeve-hours',
    title: 'How Many Hours Should You Wear a Knee Sleeve? (The 2–3 Hour Active Rule)',
    description: 'Learn when a knee sleeve may be useful, how to take regular breaks, and the simple 2–3 hour active rule for comfortable daily wear. Wear it as needed.',
    intro: 'A knee sleeve is usually most useful during an activity when you want a little warmth or a gentle feeling of support. It does not need to be worn all day to be useful. For everyday comfort, think of it as activity gear: put it on for a walk, errands, or a workout, then take it off when that activity is over.',
    sections: [
      {
        heading: 'Use activity, not the clock, as your guide',
        text: 'There is no single number of hours that suits everyone or every sleeve. A practical starting point is to wear it for one active block of about two to three hours, then remove it and check how your skin and leg feel. This is a comfort guideline, not a medical limit. If your task is shorter, take it off sooner; if you need support later, you can put it on again.',
      },
      {
        heading: 'Build in breaks and check your skin',
        text: 'During a break, look for deep marks that do not fade, rubbing, unusual redness, or irritation. Give the area some air and let the leg move freely. A sleeve should feel snug and steady, not restrictive. Remove it immediately if you notice tingling, numbness, unusual coolness, a change in skin color, or discomfort that grows while wearing it.',
      },
      {
        heading: 'Match the sleeve to the day',
        text: 'For a desk day, you may not need a sleeve at all. For a longer walk, gardening, or a fitness class, wearing one during the activity may feel helpful. Choose a comfortable fit and follow the garment label for washing and use. A sleeve is not a substitute for gradually increasing activity, taking sensible rest breaks, or paying attention to how your body responds.',
      },
      {
        heading: 'Let comfort guide your routine',
        text: 'Try the sleeve during a familiar, low-pressure activity first rather than wearing it for the first time all day. Compare how it feels during movement and after removal. If it bunches, slips, creates pressure, or makes movement feel awkward, stop and reassess the size or style. Persistent pain, swelling, or symptoms after an injury deserve advice from a qualified health professional.',
      },
      {
        heading: 'A simple routine to remember',
        text: 'Put the sleeve on shortly before the active task, take it off when the task ends or after a couple of hours, and check your skin before deciding whether to wear it again. Keep it clean and dry, and do not sleep in it unless a clinician who knows your situation specifically advises you to do so. Your comfort and normal circulation matter more than reaching a target number.',
      },
    ],
    do: 'Wear it for a chosen active task, take breaks, and check your skin and comfort.',
    avoid: 'Do not treat the sleeve as an all-day requirement or ignore tingling, numbness, or pressure.',
  },
  {
    slug: 'knee-sleeve-fit-test',
    title: 'How Tight Should a Knee Sleeve Be? (The 2-Finger Fit Test)',
    description: 'Use this simple two-finger fit check to find a knee sleeve that feels secure without pinching, slipping, or restricting comfortable movement. Try now.',
    intro: 'A knee sleeve should feel evenly snug, like a close-fitting layer, while still allowing you to bend and straighten your leg comfortably. It should not pinch, throb, or leave you eager to pull it off. Fit matters more than choosing the tightest option: excessive pressure can make an otherwise useful sleeve uncomfortable.',
    sections: [
      {
        heading: 'Try the two-finger check',
        text: 'With the sleeve in place, see whether you can slide two fingers under the top edge without forcing them or stretching the fabric sharply. This is a quick comfort check, not a precise medical measurement. The sleeve should stay in position when you walk and bend your knee, while the top and bottom edges should lie flat rather than roll into a tight band.',
      },
      {
        heading: 'Check the whole leg, not just the edge',
        text: 'Walk a few steps, sit down, and gently bend and straighten your knee. Notice whether pressure feels even around the joint. A sleeve that is too tight may cause pinching, throbbing, tingling, numbness, or unusual coolness below it. Take it off straight away if you notice a change in sensation or color. Do not rely on a two-finger fit if you are already uncomfortable.',
      },
      {
        heading: 'Use the maker’s size chart',
        text: 'Measure where the manufacturer instructs, often around the knee or at a specified distance above or below it. Different brands use different patterns, so a size that fits one sleeve may not fit another. If your measurement is between sizes, consult that brand’s directions and consider whether you prefer a lighter, more flexible feel. Do not force a sleeve over the leg.',
      },
      {
        heading: 'Look for slipping, bunching, and pressure marks',
        text: 'A sleeve that slides down or twists may be too large, the wrong shape, or unsuitable for your activity. One that rolls at the edges or creates persistent deep marks may be too tight or poorly positioned. Smooth wrinkles without pulling the fabric hard. After taking it off, check your skin; mild temporary impressions can happen, but pain, lasting marks, or irritation are signs to stop and reassess.',
      },
      {
        heading: 'Choose comfort over compression',
        text: 'Try a new sleeve at home during a short, ordinary activity before using it for a long outing. Follow its care instructions, since stretched or damaged fabric may fit differently over time. If you have circulation or sensation concerns, swelling, or a medical condition affecting your legs, ask a qualified professional before using compression wear. A sleeve should never make movement feel less safe.',
      },
    ],
    do: 'Check fit while standing and moving; the fabric should feel secure, smooth, and comfortable.',
    avoid: 'Do not size down just to get more compression or keep wearing a sleeve that causes symptoms.',
  },
  {
    slug: 'stiff-knees-morning',
    title: 'Stiff Knees in the Morning? Try This 3-Minute Bedside Warm-Up',
    description: 'Ease into your morning with a gentle three-minute bedside movement routine and practical ways to start the day without rushing stiff knees. Go slowly.',
    intro: 'A slow start can make mornings feel more manageable when your knees seem stiff after resting. This simple bedside sequence takes about three minutes and uses small, comfortable movements before you stand. Keep every motion gentle and within an easy range. It is a general wellness routine, not a treatment or a way to push through pain.',
    sections: [
      {
        heading: 'Minute one: wake up the ankles',
        text: 'Sit or lie comfortably with your legs supported. Point your toes away, then draw them back toward you, moving both ankles slowly for about 30 seconds. Next, make small ankle circles in each direction for another 30 seconds. Keep your breathing relaxed and your knee muscles soft. These easy movements let you begin moving without asking your knees to carry your body weight immediately.',
      },
      {
        heading: 'Minute two: gently bend and straighten',
        text: 'While seated on the edge of the bed or lying down, slide one heel a short distance toward you, then ease it away until your leg is comfortable again. Repeat slowly for around 30 seconds, then switch sides. Keep the movement smooth; the heel does not need to reach your body. If the motion feels sharp, catch-like, or increasingly uncomfortable, stop rather than forcing a larger bend.',
      },
      {
        heading: 'Minute three: sit tall and prepare to rise',
        text: 'Sit near the edge of the bed with both feet resting on the floor. Straighten your back, take a few calm breaths, and shift your weight gently from one foot to the other. If comfortable, straighten one knee partway and lower the foot again, alternating sides for about a minute. Keep the range small and use your hands for balance if needed.',
      },
      {
        heading: 'Stand in stages and make the room ready',
        text: 'Before standing, make sure your feet are planted and the floor is clear. Move toward the edge of the bed, lean your chest slightly forward, and use a stable surface or your hands on the bed for assistance if necessary. Rise slowly, pause, and take a few comfortable steps only when you feel steady. Supportive footwear and an uncluttered path can make the first moments easier.',
      },
      {
        heading: 'Adjust the routine to your morning',
        text: 'Repeat only the movements that feel easy, and reduce the time or range whenever needed. You can also try a warm shower or a few minutes of gentle walking once you are safely upright. Morning stiffness that is severe, new, persistent, or accompanied by marked swelling or warmth should be discussed with a healthcare professional. Stop the routine if you feel unsteady or develop pain.',
      },
    ],
    do: 'Move slowly, keep the range comfortable, and use a stable support when standing.',
    avoid: 'Do not bounce, force a bend, or continue through sharp pain or unsteadiness.',
  },
  {
    slug: 'chair-stand-knee-pain',
    title: 'How to Stand Up From a Chair Without Pushing on Your Knees',
    description: 'Learn a steady chair-rise setup using your feet, hips, and a stable armrest to make standing feel more controlled and comfortable. Practice the setup.',
    intro: 'Getting up from a chair can feel awkward when you instinctively push down on your knees. A few small setup changes can help you use your feet, hips, and a stable chair or armrest instead. Move at your own pace and use the support that feels safest. This everyday technique is not a substitute for individualized advice if standing is difficult or painful.',
    sections: [
      {
        heading: 'Start with the right chair position',
        text: 'Choose a firm, stable chair that does not slide or tip. Move toward the front of the seat, keeping your back comfortably upright. Place both feet flat on the floor about hip-width apart, with your heels slightly behind your knees if that feels natural. If your feet cannot reach the floor, use a stable foot support rather than balancing on your toes.',
      },
      {
        heading: 'Bring your body forward',
        text: 'Rest your hands on the armrests or a sturdy seat edge, not directly on your kneecaps. Lean your chest gently forward from your hips, as if bringing your nose over your toes. Keep your gaze ahead and your feet grounded. A small forward shift brings your body weight above your feet and can make the rise feel more coordinated than trying to lift straight up.',
      },
      {
        heading: 'Push through your feet and rise steadily',
        text: 'Press your feet into the floor and use the chair arms for assistance while you straighten your hips and knees together. Exhale as you rise if that helps you avoid holding your breath. Stand in one controlled movement rather than rocking repeatedly or pulling on a nearby object that might move. Once upright, pause briefly and make sure you feel balanced before stepping.',
      },
      {
        heading: 'Make the task easier when needed',
        text: 'A slightly higher, firm seat may be more manageable than a low, soft sofa. Keep the chair close to a wall or another stable surface, but do not use a wheeled chair. If one side feels less steady, avoid twisting and ask someone to help position a stable support. You can practice the movement once or twice when you are not rushed, stopping if it becomes uncomfortable.',
      },
      {
        heading: 'Use the same setup in reverse',
        text: 'To sit down, back up until you feel the chair behind your legs, reach for the armrests, and lower yourself slowly by bending at the hips and knees. Avoid dropping into the seat. If you regularly need help standing, feel unsteady, or experience ongoing pain, swelling, or weakness, speak with a qualified healthcare professional or movement specialist about a safe plan for you.',
      },
    ],
    do: 'Use a firm chair, plant your feet, lean forward, and push from the floor and armrests.',
    avoid: 'Do not push directly on your kneecaps, pull on unstable furniture, or rush the rise.',
  },
  {
    slug: 'night-knee-wrap',
    title: 'Should You Sleep in a Knee Sleeve? Loose Crepe Wrap vs. Tight Sleeve',
    description: 'Compare sleeping without a sleeve, a loose crepe wrap, and a snug knee sleeve, with comfort and overnight safety tips to consider. Start with comfort.',
    intro: 'For most everyday situations, a knee sleeve is designed for waking activities rather than overnight wear. When you sleep, you may not notice pressure building or a sleeve shifting. If you are deciding between a tight sleeve and a loose crepe wrap, prioritize comfort, easy movement, and clear guidance from a clinician who knows your circumstances.',
    sections: [
      {
        heading: 'Why a snug sleeve may not suit sleep',
        text: 'A sleeve that feels fine while you are awake can bunch, roll, or press on one area when you change positions. Sleeping also means you may not respond promptly to tingling, numbness, unusual coolness, or a change in skin color. Unless a qualified clinician has specifically advised overnight use, take a standard knee sleeve off before bed and let your skin rest.',
      },
      {
        heading: 'A wrap is not automatically safer',
        text: 'A crepe bandage can be adjusted, but it can also tighten unevenly or loosen and shift. “Loose” should never mean so loose that it tangles or restricts movement, and wrapping should not create a tight ring above or below the knee. If you have been told to use a wrap, follow the instructions you were given and ask the clinician or pharmacist to show you a safe application.',
      },
      {
        heading: 'Keep bedtime simple and comfortable',
        text: 'If you do not have specific medical instructions, remove compression garments before sleeping. Choose a comfortable resting position and use pillows only if they help you relax without forcing your knee into a strained angle. Keep the skin clean and dry, and check it for irritation before bed. If you wake and notice a garment has shifted or feels tight, remove it rather than adjusting it repeatedly in the dark.',
      },
      {
        heading: 'Follow individualized instructions',
        text: 'Some people may receive specific directions for post-procedure support, injury care, or a prescribed brace. Those directions can differ from general wellness advice, so follow the care team’s exact instructions about timing, fit, and overnight use. Do not substitute a crepe wrap for a prescribed device or change a clinician’s plan without checking with them first.',
      },
      {
        heading: 'Know when to seek help',
        text: 'Remove a sleeve or wrap if it causes numbness, tingling, worsening discomfort, unusual coolness, or color changes. Contact a healthcare professional for advice if symptoms persist, the knee becomes markedly swollen or warm, or you are unsure whether overnight support is appropriate. General comfort tips cannot diagnose the cause of knee symptoms or determine whether a particular wrap is suitable for you.',
      },
    ],
    do: 'Use prescribed overnight support only as directed and check comfort and skin condition.',
    avoid: 'Do not sleep in a tight sleeve or improvise a wrap that can shift, tighten, or tangle.',
  },
];

const descriptionForIndex = 'Browse practical, easy-to-follow knee wellness guides on sleeve fit, everyday movement, morning stiffness, chair stands, and overnight comfort.';

function useGuideMetadata(title: string, description: string) {
  useEffect(() => {
    const previousTitle = document.title;
    let descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const hadDescriptionMeta = Boolean(descriptionMeta);

    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.name = 'description';
      document.head.appendChild(descriptionMeta);
    }

    const previousDescription = descriptionMeta.content;
    document.title = title;
    descriptionMeta.content = description;

    return () => {
      document.title = previousTitle;
      if (descriptionMeta) {
        if (hadDescriptionMeta) {
          descriptionMeta.content = previousDescription;
        } else {
          descriptionMeta.remove();
        }
      }
    };
  }, [title, description]);
}

function GuideLinks({ currentSlug }: { currentSlug?: string }) {
  const relatedGuides = guides.filter((guide) => guide.slug !== currentSlug);

  return (
    <nav aria-label="Related knee prevention guides" className="mt-8 rounded-2xl border border-emerald-400/20 bg-emerald-950/30 p-5">
      <h2 className="text-lg font-extrabold text-slate-100">More free knee prevention guides</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {relatedGuides.map((guide) => (
          <li key={guide.slug}>
            <Link className="text-sm font-semibold text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-100" to={`/guides/${guide.slug}`}>
              {guide.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function GuidesIndex() {
  useGuideMetadata('Free Knee Prevention Guides | Knee-Care', descriptionForIndex);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 text-slate-100 sm:py-12">
      <header className="rounded-3xl border border-emerald-400/25 bg-[#0d2e22]/85 p-6 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:p-9">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">Knee-Care • Free Guides</p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-slate-100 sm:text-4xl">Everyday Knee Prevention Guides</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-emerald-100/85">
          Clear, practical wellness tips for everyday movement, comfortable support, and simple habits. Choose a guide below and make the advice work at your pace.
        </p>
      </header>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.slug} className="rounded-2xl border border-emerald-400/20 bg-[#0d2e22]/80 p-5 shadow-lg backdrop-blur-md">
            <Link to={`/guides/${guide.slug}`} className="text-lg font-extrabold leading-snug text-emerald-100 hover:text-emerald-300">
              {guide.title}
            </Link>
            <p className="mt-2 text-sm leading-6 text-slate-300">{guide.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function GuidesSection() {
  const { slug } = useParams<{ slug: string }>();
  const guide = guides.find((item) => item.slug === slug);

  if (!guide) {
    return <GuidesIndex />;
  }

  return <GuidePage guide={guide} />;
}

function GuidePage({ guide }: { guide: Guide }) {
  useGuideMetadata(guide.title, guide.description);

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-8 text-slate-100 sm:py-12">
      <header className="rounded-3xl border border-emerald-400/25 bg-[#0d2e22]/85 p-6 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:p-9">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">Free Knee Prevention Guide</p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-slate-100 sm:text-4xl">{guide.title}</h1>
        <p className="mt-4 text-base leading-7 text-emerald-100/90">{guide.intro}</p>
      </header>

      <div className="mt-6 space-y-4">
        {guide.sections.map((section) => (
          <section key={section.heading} className="rounded-2xl border border-emerald-400/20 bg-[#0d2e22]/80 p-5 shadow-lg backdrop-blur-md sm:p-6">
            <h2 className="text-lg font-extrabold text-emerald-100">{section.heading}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-200">{section.text}</p>
          </section>
        ))}
      </div>

      <section aria-label="Quick summary" className="mt-6 grid gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-950/50 p-5 sm:grid-cols-2 sm:p-6">
        <div>
          <h2 className="font-black text-emerald-200">✅ DO</h2>
          <p className="mt-2 text-sm leading-6 text-emerald-50">{guide.do}</p>
        </div>
        <div>
          <h2 className="font-black text-rose-200">❌ AVOID</h2>
          <p className="mt-2 text-sm leading-6 text-emerald-50">{guide.avoid}</p>
        </div>
      </section>

      <p className="mt-5 text-xs leading-5 text-slate-400">
        Wellness information only; this guide is not medical advice, diagnosis, or treatment. Stop any activity that feels unsafe, and consult a qualified healthcare professional about persistent or concerning symptoms.
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="wellness-cta flex min-h-12 flex-1 items-center justify-center rounded-full border border-emerald-300/50 px-5 py-3 text-center text-sm font-black text-slate-950">
          Take the 20-Second Daily Knee Prevention Check →
        </Link>
        <Link to="/help" className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-950/40 px-5 py-3 text-center text-sm font-bold text-emerald-100 transition hover:bg-emerald-900/60">
          Ask Our Free AI Knee Prevention Coach →
        </Link>
      </div>

      <GuideLinks currentSlug={guide.slug} />
    </article>
  );
}

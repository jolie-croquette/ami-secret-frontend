import type { Translation } from '../../types';
import type fr from '../fr/landing';

const landing: Translation<typeof fr> = {
  hero: {
    title: 'Nobody draws their own husband.',
    body: 'Or the same person as last time. Kidonne runs your gift exchange draw by your rules, and everyone joins with a link and a first name. Nobody has to make an account. It’s free, and there are no ads.',
    ctaSignup: 'Start an exchange',
    ctaGames: 'Open my games',
    ctaCode: 'I got a code',
  },
  timeline: {
    title: 'Twelve days. Zero reply-all.',
    occasions:
      'The example is an office Valentine’s. It works the same for Christmas Eve at your grandmother’s, a weekend at the cottage or a summer camp of 80 kids.',
    steps: {
      create: {
        date: 'February 2',
        text: 'You create “Office Valentine’s” and drop the link in the team channel. A first name is all anyone needs to join.',
      },
      fill: {
        date: 'February 4',
        text: 'Everyone has written what they like and what they can’t stand. You mark that Julie and Marc can’t draw each other. They’ve been dating since summer.',
      },
      draw: {
        date: 'February 6',
        text: 'You run the draw. Everyone opens the game to see their name, and can message the person they’re spoiling without signing it.',
      },
      day: {
        date: 'February 14',
        text: 'A reminder on the day. At lunch you reveal who had who, and anyone who wants to posts their “it was me” to their story.',
      },
    },
  },
  tour: {
    title: 'There’s no app to install. It’s a link.',
    shots: {
      dashboard: {
        alt: 'The list of your current games',
        caption: 'One game per crew. Work stays out of the family one.',
      },
      lobby: {
        alt: 'The person you’re spoiling and what they like',
        caption: 'Sophie doesn’t want perfume. It’s right there. No excuses.',
      },
      chat: {
        alt: 'Anonymous messages between players',
        caption: 'Ask for their shoe size without blowing your cover.',
      },
    },
  },
  formulas: {
    title: 'One Christmas Eve or seven weeks of camp.',
    body: 'Every formula is free. Your crew sets the gift budget, not us.',
    colName: 'Formula',
    colHow: 'How it works',
    items: {
      once: {
        name: 'One exchange, one time',
        rythme: 'One gift each, on the day you pick',
        note: 'Christmas Eve, the office party, a friend’s birthday.',
      },
      weeks: {
        name: 'Several weeks',
        rythme: 'A small gift every week, for as long as you want',
        note: 'Built for camps. Kids don’t need an email: they draw with a printed ticket and its QR code.',
      },
      monthly: {
        name: 'Ongoing group',
        rythme: 'A new draw every month, on its own',
        note: 'With a small mission each month. New people can join along the way.',
      },
      custom: {
        name: 'Your formula',
        rythme: 'You pick how long it runs and when reminders go out',
        note: 'For the crew that does nothing like everyone else.',
      },
    },
  },
  features: {
    title: 'Every way a gift exchange goes wrong.',
    items: {
      rules: {
        title: 'The roommates who drew each other',
        text: 'You say who can’t draw who, and when you redraw, nobody lands on the same person twice.',
      },
      wishes: {
        title: 'The third scarf this year',
        text: 'Everyone notes what they like, what they don’t want and any allergies, plus a wishlist with links.',
      },
      hints: {
        title: 'The “what’s your shoe size?” that gives it away',
        text: 'You message the person you’re spoiling, they write back, and your name never shows up.',
      },
      reminders: {
        title: 'The one who shows up empty-handed',
        text: 'The draw, new messages and gift day come in as notifications on their phone.',
      },
    },
    privacy:
      'Your info stays yours. We don’t sell it, and you can ask us to delete it anytime, as Québec’s Law 25 provides.',
  },
  finalCta: {
    title: 'Your crew just types a first name.',
  },
  newName: {
    back: 'Back',
    title: 'Ami Secret is now called Kidonne',
    intro:
      'We changed our name and our look, but it’s still us. Same team, same site, same account. If you already played on Ami Secret, there’s nothing to do: everything is still there.',
    changesTitle: 'What changes',
    changes: {
      name: 'The name: Kidonne, instead of Ami Secret.',
      look: 'The whole look, brighter and easier to read on your phone.',
      avatar: 'A profile photo, if you want one. It always stays hidden in anonymous messages.',
      wishlist: 'A gift list with links and details, like size or colour.',
      create: 'Creating an exchange is simpler. All the draw rules are still there.',
    },
    sameTitle: 'What stays the same',
    same: {
      people: 'The same people, in Quebec.',
      address: 'The same address: amisecret.xyz.',
      account: 'Your account, your password, your exchanges and your messages.',
      free: 'It’s still free.',
    },
    whyTitle: 'Why a new name?',
    why:
      '“Ami secret” (secret friend) is just one kind of exchange. People also use it for Valentine’s Day at the office, family parties, camps and groups that draw names every month. Kidonne works for every occasion.',
  },
  valentine: {
    kicker: 'Valentine’s Day at the office',
    title: 'A Secret Santa for Valentine’s Day at the office.',
    body: 'Each coworker secretly draws someone and leaves them a small treat on February 14. No romance, just appreciation. It’s ready in two minutes.',
    cta: 'Set up my office exchange',
    ctaCode: 'I have a code',
    free: 'Free. Coworkers can play with just their first name.',
    slip: { name: 'Mathieu', likes: 'Black coffee, plants', avoid: 'Chocolate', budget: '$10' },
    how: {
      title: 'How it works',
      create: { title: 'You create the game', text: 'Pick “Valentine’s Day at the office”: a suggested $10 budget and a reminder two days before.' },
      draw: { title: 'You draw names in early February', text: 'Share the link in your team channel. Everyone draws someone, in secret.' },
      give: { title: 'On the 14th, the treats come out', text: 'A small gift on the desk, then you reveal who had whom. Everyone can share their reveal.' },
    },
    ideas: {
      title: 'Ideas under $10',
      intro: 'Small, personal and easy to leave on a desk.',
      list: {
        coffee: 'Their favourite coffee, with a note',
        plant: 'A small succulent for their desk',
        note: 'A card about what you enjoy about working with them',
        snack: 'Their favourite snack (check allergies on their list)',
        desk: 'A desk gadget: a fun pen, silly sticky notes, a mug',
        playlist: 'A playlist made for them, with a QR code',
      },
    },
    faq: {
      title: 'Questions',
      awkward: { q: 'Isn’t Valentine’s Day at the office awkward?', a: 'It’s about appreciation between coworkers, not romance. The draw is anonymous, and the organizer can keep certain pairs from drawing each other.' },
      cost: { q: 'How much does it cost?', a: 'Kidonne is free. You suggest a budget, and Kidonne never asks anyone to pay.' },
      account: { q: 'Do my coworkers need an account?', a: 'No. With the link, a first name is enough. Anyone can add an email later.' },
      when: { q: 'When should we draw names?', a: 'Around early February, so everyone has a week or two.' },
      remote: { q: 'What if the team works remotely?', a: 'It still works: a gift card, a delivery or a note. Anonymous messages let you ask for an address without giving yourself away.' },
    },
  },
};

export default landing;

/**
 * The hearth bookcase: real books worth a whole evening. Each says why it might suit a wandering mind.
 * `free` marks books in the public domain; their link goes to Project Gutenberg. Everything else
 * links to Open Library, where most can be borrowed for free.
 */
export interface Book {
  id: string;
  title: string;
  author: string;
  year: string;
  shelf: 'world' | 'stories' | 'mind';
  why: string;
  free?: boolean;
}

export const BOOKS: Book[] = [
  // the world around us
  { id: 'origin', title: 'On the Origin of Species', author: 'Charles Darwin', year: '1859', shelf: 'world', free: true,
    why: 'Slower going than you might expect, and gentler. Darwin opens with pigeon breeders and garden plants before the big idea lands, and you watch a careful mind build a case.' },
  { id: 'silent-spring', title: 'Silent Spring', author: 'Rachel Carson', year: '1962', shelf: 'world',
    why: 'A book about pesticides that changed how people saw the living world. Read it for the prose as much as the argument.' },
  { id: 'cosmos', title: 'Cosmos', author: 'Carl Sagan', year: '1980', shelf: 'world',
    why: 'A tour from the atom to the galaxy by someone who never lost his sense of wonder. Some of the science has moved on; the feeling hasn’t.' },
  { id: 'hidden-life', title: 'The Hidden Life of Trees', author: 'Peter Wohlleben', year: '2015', shelf: 'world',
    why: 'A forester’s affectionate, sometimes contested, account of how trees live together. Pair it with the library’s read on the wood wide web.' },
  { id: 'walden', title: 'Walden', author: 'Henry David Thoreau', year: '1854', shelf: 'world', free: true,
    why: 'Two years in a cabin by a pond, written up as an experiment in living deliberately. Dip in anywhere; it rewards a slow afternoon.' },
  { id: 'microbes', title: 'I Contain Multitudes', author: 'Ed Yong', year: '2016', shelf: 'world',
    why: 'The microbes that live in and on every animal, told with curiosity and wit. You will never feel alone again.' },

  // stories & making
  { id: 'odyssey', title: 'The Odyssey', author: 'Homer', year: 'c. 8th century BCE', shelf: 'stories', free: true,
    why: 'The original long way home. Choose a modern translation that reads easily; the story of a clever, tired traveller still works.' },
  { id: 'pride', title: 'Pride and Prejudice', author: 'Jane Austen', year: '1813', shelf: 'stories', free: true,
    why: 'Funny, sharp and warm. A novel about how hard it is to see people clearly, including yourself.' },
  { id: 'frankenstein', title: 'Frankenstein', author: 'Mary Shelley', year: '1818', shelf: 'stories', free: true,
    why: 'Written when Shelley was still a teenager, and less about a monster than about responsibility for what we make.' },
  { id: 'alice', title: 'Alice’s Adventures in Wonderland', author: 'Lewis Carroll', year: '1865', shelf: 'stories', free: true,
    why: 'A logician’s playground disguised as a children’s book. Wonderful to read aloud, at any age.' },
  { id: 'story-of-art', title: 'The Story of Art', author: 'E. H. Gombrich', year: '1950', shelf: 'stories',
    why: 'The whole history of art told as one clear, friendly story. Gombrich writes as if he is walking through a gallery beside you.' },
  { id: 'little-history', title: 'A Little History of the World', author: 'E. H. Gombrich', year: '1936', shelf: 'stories',
    why: 'Written for children in six weeks, and loved by adults ever since. All of history in short, kind chapters.' },

  // mind & meaning
  { id: 'meditations', title: 'Meditations', author: 'Marcus Aurelius', year: 'c. 170 CE', shelf: 'mind', free: true,
    why: 'Private notes an emperor wrote to steady himself, never meant for us. Read one entry a day.' },
  { id: 'thinking-fast', title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', year: '2011', shelf: 'mind',
    why: 'Two ways the mind works and the shortcuts that trip us up. Some of the studies it cites have not held up, which is itself a lesson.' },
  { id: 'mans-search', title: 'Man’s Search for Meaning', author: 'Viktor E. Frankl', year: '1946', shelf: 'mind',
    why: 'A psychiatrist’s account of surviving the camps, and what he learned about meaning. Short, heavy and quietly hopeful.' },
  { id: 'sophies-world', title: 'Sophie’s World', author: 'Jostein Gaarder', year: '1991', shelf: 'mind',
    why: 'A history of philosophy wrapped in a mystery novel. A gentle first door into big questions.' },
  { id: 'how-to-do-nothing', title: 'How to Do Nothing', author: 'Jenny Odell', year: '2019', shelf: 'mind',
    why: 'On resisting the attention economy by noticing birds, places and each other. Very much the spirit of this garden.' },
  { id: 'four-thousand-weeks', title: 'Four Thousand Weeks', author: 'Oliver Burkeman', year: '2021', shelf: 'mind',
    why: 'An average life is about four thousand weeks. A calm, funny book about making peace with not getting everything done.' },
];

export const BOOK_SHELVES: { id: Book['shelf']; label: string }[] = [
  { id: 'world', label: 'The World Around Us' },
  { id: 'stories', label: 'Stories & Making' },
  { id: 'mind', label: 'Mind & Meaning' },
];

/** Every book has a small cover in public/assets/covers, taken from Open Library (credited on the shelf). */
export const bookCover = (b: Book) => `/assets/covers/${b.id}.webp`;

export function bookLink(b: Book) {
  const q = encodeURIComponent(`${b.title} ${b.author}`);
  return b.free
    ? { label: 'Read it free (Project Gutenberg)', url: `https://www.gutenberg.org/ebooks/search/?query=${q}` }
    : { label: 'Find or borrow it (Open Library)', url: `https://openlibrary.org/search?q=${q}` };
}

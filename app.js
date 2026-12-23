const { claims, results, sourcesChecked } = window.HYPE_GAME;
const verdictLabels = { useful: 'Useful', hype: 'Hype' };

const find = selector => document.querySelector(selector);

let currentClaim = 0;
let votes = [];

function getScore() {
  return claims.filter((claim, index) => claim.verdict === votes[index]).length;
}

function getResult(score) {
  return results.find(result => score >= result.minimum);
}

function showClaim(moveFocus = true) {
  find('#welcome').hidden = currentClaim > 0;
  find('#progress-label').textContent = `Claim ${currentClaim + 1} of ${claims.length}`;
  find('#progress-bar').max = claims.length;
  find('#progress-bar').value = currentClaim + 1;
  find('#claim-text').textContent = `“${claims[currentClaim].claim}”`;
  find('#vote-buttons').hidden = false;
  find('#verdict').hidden = true;
  find('#result-screen').hidden = true;
  find('#game-screen').hidden = false;

  if (moveFocus) {
    window.scrollTo(0, 0);
    // Moving focus tells screen reader users that the claim changed.
    find('#claim-text').focus({ preventScroll: true });
  }
}

function vote(choice) {
  const claim = claims[currentClaim];
  votes[currentClaim] = choice;
  const isRight = choice === claim.verdict;

  find('#verdict').className = `verdict ${claim.verdict}`;
  find('#verdict-title').textContent = `${isRight ? 'You got it.' : 'Not this time.'} It’s ${claim.verdict === 'hype' ? 'hype' : 'useful'}.`;
  find('#verdict-why').textContent = claim.why;
  find('#lesson-label').textContent = claim.verdict === 'hype' ? 'Warning sign:' : 'Good sign:';
  find('#lesson-text').textContent = claim.lesson;
  find('#source-link').textContent = claim.source;
  find('#source-link').href = claim.url;
  find('#next-button').textContent = currentClaim === claims.length - 1 ? 'See my score' : 'Next claim';

  find('#vote-buttons').hidden = true;
  find('#verdict').hidden = false;
  find('#verdict-title').focus({ preventScroll: true });
  find('#verdict').scrollIntoView({ block: 'nearest' });
}

function fillList(selector, items) {
  find(selector).replaceChildren(...items.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
}

function showResult() {
  const score = getScore();
  const result = getResult(score);
  find('#score').textContent = `${score} out of ${claims.length}`;
  find('#result-title').textContent = result.title;
  find('#result-text').textContent = result.text;
  find('#copy-status').textContent = '';

  find('#recap').replaceChildren(...claims.map((claim, index) => {
    const row = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = claim.claim;
    const outcome = document.createElement('strong');
    outcome.textContent = `${verdictLabels[claim.verdict]} · ${votes[index] === claim.verdict ? 'you got it' : 'you missed it'}`;
    row.append(text, outcome);
    return row;
  }));

  find('#game-screen').hidden = true;
  find('#result-screen').hidden = false;
  window.scrollTo(0, 0);
  find('#result-title').focus({ preventScroll: true });
}

async function copyScore() {
  // A link to a page on the visitor's own computer would be no use to anyone else.
  const link = window.location.protocol === 'https:' ? `\n${window.location.href.split('#')[0]}` : '';
  const text = `I scored ${getScore()} out of ${claims.length} on “Useful or hype?” Can you spot the AI hype?${link}`;
  try {
    await navigator.clipboard.writeText(text);
    find('#copy-status').textContent = 'Score copied. Paste it anywhere.';
  } catch {
    find('#copy-status').textContent = `Your browser blocked copying. You can copy this instead: ${text}`;
  }
}

document.querySelectorAll('[data-vote]').forEach(button => {
  button.addEventListener('click', () => vote(button.dataset.vote));
});

find('#next-button').addEventListener('click', () => {
  if (currentClaim === claims.length - 1) {
    showResult();
    return;
  }
  currentClaim += 1;
  showClaim();
});

find('#restart-button').addEventListener('click', () => {
  currentClaim = 0;
  votes = [];
  showClaim();
});

find('#copy-button').addEventListener('click', copyScore);
fillList('#warning-signs', claims.filter(claim => claim.verdict === 'hype').map(claim => claim.lesson));
fillList('#good-signs', claims.filter(claim => claim.verdict === 'useful').map(claim => claim.lesson));
find('#checked-date').textContent = sourcesChecked;
find('#year').textContent = new Date().getFullYear();
showClaim(false);

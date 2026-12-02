import { Fragment } from 'react';

// Découpe un titre en mots, chacun dans un masque, pour les faire monter à l'apparition
function Split({ text }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="w">
        <span className="wi" style={{ '--i': i }}>{word}</span>
      </span>
    </Fragment>
  ));
}

export default Split;

import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { searchClubs, summarise } from './clubs';
import { COMPOSITE_COLOR, CREW_COLOR } from './colors';

const Container = styled.div`
  position: relative;
  max-width: 560px;
  margin-top: 5px;
`;

// Phones zoom the page in when a focused input's text is smaller than 16px.
const Input = styled.input`
  font-size: 16px;
`;

const List = styled.ul`
  position: absolute;
  z-index: 10;
  top: 42px;
  left: 0;
  right: 0;
  max-height: 50vh;
  margin: 0;
  padding: 4px 0;
  overflow-y: auto;
  list-style: none;
  background: white;
  border: 1px solid darkgrey;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
`;

const Option = styled.li`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  font-size: 15px;
  cursor: pointer;
  background: ${props => (props.$active ? '#e7eef1' : 'transparent')};
`;

const Note = styled.div`
  margin-top: 6px;
  font-size: 14px;

  @media (max-width: 700px) {
    font-size: 12px;
  }
`;

const Muted = styled.span`
  flex: none;
  color: #666;
`;

const Key = styled.span`
  display: inline-block;
  width: 5px;
  height: 12px;
  margin-right: 4px;
  vertical-align: -1px;
  background: ${props => props.$color};
`;

const CopyButton = styled.button`
  padding: 0;
  border: 0;
  background: none;
  color: #0b5ed7;
  text-decoration: underline;
`;

const ordinals = new Intl.PluralRules('en-GB', { type: 'ordinal' });
const SUFFIXES = { one: 'st', two: 'nd', few: 'rd', other: 'th' };
const ordinal = n => `${n}${SUFFIXES[ordinals.select(n)]}`;

const count = (n, noun) => `${n} ${noun}${n === 1 ? '' : 's'}`;

function Summary({ club }) {
  const [copied, setCopied] = useState('');
  useEffect(() => setCopied(''), [club]);

  const { crews, composites, best, fastest } = summarise(club);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied('Link copied');
    } catch {
      setCopied('Copy the link from the address bar');
    }
  };

  return (
    <Note>
      <span role="status">
        {crews > 0 && (
          <>
            <Key $color={CREW_COLOR} />
            {count(crews, 'crew')}
          </>
        )}
        {crews > 0 && composites > 0 && ' and '}
        {composites > 0 && (
          <>
            <Key $color={COMPOSITE_COLOR} />
            {count(composites, 'composite')} with other clubs
          </>
        )}
        . Best finish <b>{ordinal(best.index)}</b> in {best.year}, fastest time{' '}
        <b>{fastest.time}</b> in {fastest.year}.
      </span>{' '}
      <CopyButton type="button" onClick={copyLink}>
        Copy link
      </CopyButton>{' '}
      <span role="status">{copied}</span>
    </Note>
  );
}

const ClubSearch = ({ clubs, club, onSelect }) => {
  const [text, setText] = useState(club ? club.name : '');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const list = useRef(null);

  const matches = open ? searchClubs(clubs, text) : [];
  const noMatch = open && text.trim() !== '' && matches.length === 0;

  useEffect(() => {
    const option = list.current && list.current.children[active];
    if (option && option.scrollIntoView) {
      option.scrollIntoView({ block: 'nearest' });
    }
  }, [active]);

  const handleChange = event => {
    setText(event.target.value);
    setOpen(true);
    setActive(0);
    if (club) onSelect(null);
  };

  const choose = chosen => {
    setText(chosen.name);
    setOpen(false);
    onSelect(chosen);
  };

  const handleKeyDown = event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      if (matches[active]) choose(matches[active]);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(0);
      } else if (matches.length) {
        const step = event.key === 'ArrowDown' ? 1 : -1;
        setActive((active + step + matches.length) % matches.length);
      }
    } else if (event.key === 'Escape' && open) {
      // Otherwise the browser clears the box as well as closing the list.
      event.preventDefault();
      setOpen(false);
    }
  };

  return (
    <Container>
      <Input
        type="search"
        id="search"
        className="form-control"
        placeholder="Type a club's name or initials"
        aria-label="Find your club"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={matches.length > 0}
        aria-controls="club-options"
        aria-activedescendant={
          matches[active] ? `club-option-${active}` : undefined
        }
        autoComplete="off"
        autoCorrect="off"
        spellCheck="false"
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={event => event.target.select()}
        onBlur={() => setOpen(false)}
      />
      {matches.length > 0 && (
        <List id="club-options" role="listbox" aria-label="Clubs" ref={list}>
          {matches.map((match, i) => (
            <Option
              key={match.key}
              id={`club-option-${i}`}
              role="option"
              aria-selected={i === active}
              $active={i === active}
              // Keeps focus in the box, so that the list is still there to click.
              onMouseDown={event => event.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(match)}
            >
              <span>{match.name}</span>
              <Muted>{count(match.crews.length, 'crew')}</Muted>
            </Option>
          ))}
        </List>
      )}
      {noMatch && (
        <Note role="status">No clubs match “{text.trim()}”.</Note>
      )}
      {club && <Summary club={club} />}
    </Container>
  );
};

export default ClubSearch;

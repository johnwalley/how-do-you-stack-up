import React, { Component } from 'react';
import styled from 'styled-components';
import Header from './Header';
import StoryNav from './StoryNav';
import Chart from './Chart';
import Footer from './Footer';
import { buildClubs } from './clubs';
import { shareUrl } from './shareUrl';
import results from './results.json';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const chapters = [
  {
    caption: `The Women’s Eights Head of the River Race is the largest women’s rowing race in the world with 320 crews taking part. Over 3,600 results from 13 years of racing are shown below. The race was cancelled from 2019 to 2021, and high stream cut the 2024 field by around half`,
    highlights: [{ index: 93, year: 2014 }],
    annotations: [
      {
        title: `Each line represents a crew's finish time`,
        label: `For example in 2014 York University Boat Club finished with a time of 20:37.8 placing them 93rd`,
        index: 93,
        year: 2014,
        dy: -1,
      },
    ],
    searchEnabled: false,
  },
  {
    caption: `The fastest ever time was set by the Great Britain squad in 2014`,
    highlights: [{ index: 1, year: 2014 }],
    annotations: [
      {
        title: 'Course record: 17:39.8',
        label:
          'Army RC/Gloucester RC/Imperial College BC/London Head RC/ Minerva-Bath RC/Oxford Brookes University BC/Tees RC',
        index: 1,
        year: 2014,
        dy: -1,
      },
    ],
    searchEnabled: false,
  },
  {
    caption: `Some years are faster than others. The amount of water going into the river upstream makes a big difference. As does the time of day. Here we see the results of the 100th placed crew`,
    highlights: [
      { index: 100, year: 2026 },
      { index: 100, year: 2025 },
      { index: 100, year: 2024 },
      { index: 100, year: 2023 },
      { index: 100, year: 2022 },
      { index: 100, year: 2018 },
      { index: 100, year: 2017 },
      { index: 100, year: 2016 },
      { index: 100, year: 2015 },
      { index: 100, year: 2014 },
      { index: 100, year: 2013 },
      { index: 100, year: 2012 },
      { index: 100, year: 2011 },
    ],
    annotations: [
      {
        title: '2022 was the slowest year',
        label: '100th placed Kingston RC B took 22:51.7',
        index: 100,
        year: 2022,
        dy: -1,
      },
      {
        title: '2013 was the fastest year',
        label:
          '100th placed Barnes Bridge Ladies BC, Mortlake, Anglian & Alpha BC finished with a time of 20:33.9',
        index: 100,
        year: 2013,
        dy: 1,
      },
    ],
    searchEnabled: false,
  },
  {
    caption: `Here's how my club, City of Cambridge, have performed since 2011`,
    highlights: [
      { index: 22, year: 2026 },
      { index: 52, year: 2026 },
      { index: 104, year: 2026 },
      { index: 223, year: 2026 },
      { index: 35, year: 2025 },
      { index: 89, year: 2025 },
      { index: 153, year: 2025 },
      { index: 175, year: 2025 },
      { index: 211, year: 2025 },
      { index: 297, year: 2025 },
      { index: 65, year: 2024 },
      { index: 93, year: 2024 },
      { index: 155, year: 2024 },
      { index: 58, year: 2023 },
      { index: 174, year: 2023 },
      { index: 188, year: 2023 },
      { index: 298, year: 2023 },
      { index: 50, year: 2022 },
      { index: 121, year: 2022 },
      { index: 182, year: 2022 },
      { index: 150, year: 2018 },
      { index: 265, year: 2018 },
      { index: 197, year: 2017 },
      { index: 39, year: 2017 },
      { index: 77, year: 2016 },
      { index: 233, year: 2016 },
      { index: 26, year: 2015 },
      { index: 111, year: 2015 },
      { index: 114, year: 2015 },
      { index: 42, year: 2014 },
      { index: 128, year: 2014 },
      { index: 91, year: 2013 },
      { index: 214, year: 2013 },
      { index: 106, year: 2012 },
      { index: 122, year: 2012 },
      { index: 209, year: 2012 },
      { index: 238, year: 2012 },
      { index: 61, year: 2011 },
      { index: 220, year: 2011 },
      { index: 230, year: 2011 },
    ],
    annotations: [
      {
        title: 'Highest finish',
        label:
          '22nd overall and winners of the Provincial Club pennant with a time of 19:25.1',
        index: 22,
        year: 2026,
        dy: 1,
      },
    ],
    searchEnabled: false,
  },
  {
    caption: `Find your club using the search box below. Hover over or touch a crew to see details`,
    highlights: [],
    annotations: [],
    searchEnabled: true,
  },
];

const clubs = buildClubs(results);

// A link to ?club=city-of-cambridge opens the search with that club chosen.
const clubFromUrl = () => {
  const slug = new URLSearchParams(window.location.search).get('club');
  return clubs.find(club => club.slug === slug) || null;
};

class App extends Component {
  constructor(props) {
    super(props);

    const club = clubFromUrl();
    const initialCount = club ? chapters.length : 1;

    this.state = {
      count: initialCount,
      total: chapters.length,
      caption: chapters[initialCount - 1].caption,
      highlights: chapters[initialCount - 1].highlights,
      annotations: chapters[initialCount - 1].annotations,
      searchEnabled: chapters[initialCount - 1].searchEnabled,
      club,
    };
  }

  // Keeps the address in step with what is on screen, so that it can be shared.
  componentDidUpdate() {
    const url = new URL(window.location.href);
    if (this.state.searchEnabled && this.state.club) {
      url.searchParams.set('club', this.state.club.slug);
    } else {
      url.searchParams.delete('club');
    }
    if (url.href !== window.location.href) {
      window.history.replaceState(null, '', url);
    }
  }

  handleClubSelect = club => {
    this.setState({ club });
  };

  moveForwards = () => {
    const count = Math.min(this.state.count + 1, this.state.total);
    this.setState({
      count,
      caption: chapters[count - 1].caption,
      highlights: chapters[count - 1].highlights,
      annotations: chapters[count - 1].annotations,
      searchEnabled: chapters[count - 1].searchEnabled,
    });
  };

  moveBackwards = () => {
    const count = Math.max(this.state.count - 1, 1);
    this.setState({
      count,
      caption: chapters[count - 1].caption,
      highlights: chapters[count - 1].highlights,
      annotations: chapters[count - 1].annotations,
      searchEnabled: chapters[count - 1].searchEnabled,
    });
  };

  render() {
    const club = this.state.searchEnabled ? this.state.club : null;

    return (
      <AppContainer>
        <Header shareUrl={shareUrl(club)}>How do you stack up?</Header>
        <StoryNav
          count={this.state.count}
          total={this.state.total}
          caption={this.state.caption}
          searchEnabled={this.state.searchEnabled}
          clubs={clubs}
          club={this.state.club}
          handleMoveForwards={this.moveForwards}
          handleMoveBackwards={this.moveBackwards}
          handleClubSelect={this.handleClubSelect}
        />
        <Chart
          highlights={club ? club.crews : this.state.highlights}
          annotations={this.state.annotations}
        />
        <Footer />
      </AppContainer>
    );
  }
}

export default App;

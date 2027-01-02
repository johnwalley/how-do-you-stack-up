import React, { Component } from 'react';
import styled from 'styled-components';
import {
  FacebookLegacyIcon,
  FacebookShareButton,
  XLegacyIcon,
  XShareButton,
  EmailLegacyIcon,
  EmailShareButton,
} from 'react-share';

const Container = styled.div`
  height: 40px;
  display: flex;
  align-items: center;
  padding-right: 5px;
`;

const Title = styled.div`
  flex: 1;
  font-weight: bold;
  font-size: 22px;
  text-align: center;
`;

class Header extends Component {
  render() {
    const { shareUrl } = this.props;

    return (
      <Container>
        <Title>{this.props.children}</Title>
        <FacebookShareButton
          url={shareUrl}
          style={{ marginLeft: 5, cursor: 'pointer' }}
        >
          <FacebookLegacyIcon size={22} round />
        </FacebookShareButton>
        <XShareButton
          url={shareUrl}
          style={{ marginLeft: 5, cursor: 'pointer' }}
        >
          <XLegacyIcon size={22} round />
        </XShareButton>
        <EmailShareButton
          url={shareUrl}
          style={{ marginLeft: 5, cursor: 'pointer' }}
        >
          <EmailLegacyIcon size={22} round />
        </EmailShareButton>
      </Container>
    );
  }
}

export default Header;

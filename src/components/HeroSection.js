// HeroSection.js
import React from 'react';
import { Segment, Container, Header, Button, Icon } from 'semantic-ui-react';

function HeroSection() {
  return (
    <Segment
      inverted
      textAlign="center"
      vertical
      style={{
        minHeight: '70vh',
        padding: '6em 0em',
        background: 'linear-gradient(to right, #1e3c72, #2a5298)',
        color: 'white',
      }}
    >
      <Container text>
        <Header
          as="h1"
          content="Welcome to DEV@Deakin"
          inverted
          style={{
            fontSize: '3em',
            fontWeight: 'bold',
            marginBottom: '0.5em',
          }}
        />
        <Header
          as="h2"
          content="Your go-to platform for development tutorials, articles, and insights."
          inverted
          style={{
            fontSize: '1.5em',
            fontWeight: '300',
            marginBottom: '2em',
          }}
        />
        <Button primary size="huge" href="/articles">
          <Icon name="book" />
          Explore Articles
        </Button>
        <Button secondary size="huge" href="/tutorials" style={{ marginLeft: '1em' }}>
          <Icon name="video" />
          Watch Tutorials
        </Button>
      </Container>
    </Segment>
  );
}

export default HeroSection;

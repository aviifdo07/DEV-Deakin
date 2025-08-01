import React from 'react';
import { Segment, Container } from 'semantic-ui-react';

function Footer() {
  return (
    <Segment inverted vertical textAlign='center' style={{ padding: '2em 0em' }}>
      <Container>&copy; {new Date().getFullYear()} DEV@Deakin</Container>
    </Segment>
  );
}

export default Footer;

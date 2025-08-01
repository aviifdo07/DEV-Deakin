// components/About.js
import React from 'react';
import { Segment, Grid, Header, Input, Button, Icon, Divider } from 'semantic-ui-react';

function About() {
  return (
    <>
      {/* Newsletter sign-up */}
      <Segment vertical textAlign="center" style={{ padding: '3rem 2rem' }}>
        <Header as="h3">SIGN UP FOR OUR DAILY INSIDER</Header>
        <Input
          placeholder="Enter your email"
          action={{
            content: 'Subscribe',
            color: 'teal',
          }}
        />
      </Segment>

      {/* Footer style section */}
      <Segment vertical style={{ backgroundColor: '#4b9bab', padding: '4rem 2rem', color: 'white' }}>
        <Grid columns={3} divided stackable>
          <Grid.Row>
            {/* Explore */}
            <Grid.Column>
              <Header as="h4" inverted>Explore</Header>
              <p>Home</p>
              <p>Questions</p>
              <p>Articles</p>
              <p>Tutorials</p>
            </Grid.Column>

            {/* Support */}
            <Grid.Column>
              <Header as="h4" inverted>Support</Header>
              <p>FAQs</p>
              <p>Help</p>
              <p>Contact Us</p>
            </Grid.Column>

            {/* Stay Connected */}
            <Grid.Column>
              <Header as="h4" inverted>Stay Connected</Header>
              <Icon name="facebook" size="large" link />
              <Icon name="twitter" size="large" link />
              <Icon name="instagram" size="large" link />
            </Grid.Column>
          </Grid.Row>
        </Grid>

        <Divider inverted />

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <p>DEV@Deakin 2025</p>
          <p>
            Privacy Policy | Terms | Code of Conduct
          </p>
        </div>
      </Segment>
    </>
  );
}

export default About;

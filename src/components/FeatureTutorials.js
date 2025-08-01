import React from 'react';
import { Card } from 'semantic-ui-react';
import tutorials from '../data/tutorialsData';

function FeatureTutorials() {
  return (
    <div className="section">
      <h2>Featured Tutorials</h2>
      <Card.Group itemsPerRow={3}>
        {tutorials.map((tutorial, index) => (
          <Card
            key={index}
            image={tutorial.image}
            header={tutorial.title}
            description={tutorial.description}
          />
        ))}
      </Card.Group>
    </div>
  );
}

export default FeatureTutorials;
import React from 'react';
import { Card } from 'semantic-ui-react';
import articles from '../data/articlesData';

function FeatureArticles() {
  return (
    <div className="section">
      <h2>Featured Articles</h2>
      <Card.Group itemsPerRow={3}>
        {articles.map((article, index) => (
          <Card
            key={index}
            image={article.image}
            header={article.title}
            description={article.description}
          />
        ))}
      </Card.Group>
    </div>
  );
}

export default FeatureArticles;
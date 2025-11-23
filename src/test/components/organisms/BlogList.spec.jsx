import React from 'react';
import { render } from '@testing-library/react';
import BlogList from '../../../components/organisms/BlogList';

describe('BlogList', () => {

  it('renderiza los títulos', () => {
    const posts = [
      { title: 'Post 1', summary: 'x', img: 'img.jpg' },
      { title: 'Post 2', summary: 'y', img: 'img.jpg' }
    ];

    const { container } = render(<BlogList posts={posts} />);

    expect(container.textContent).toContain('Post 1');
    expect(container.textContent).toContain('Post 2');
  });

});

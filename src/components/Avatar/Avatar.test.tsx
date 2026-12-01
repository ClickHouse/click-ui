import { fireEvent } from '@testing-library/react';
import { Avatar } from '@/components/Avatar';
import { renderCUI } from '@/utils/test-utils';

describe('Avatar', () => {
  it('shows initials from the first two words when there is no image', () => {
    const { getByText, queryByRole } = renderCUI(<Avatar text="jane doe smith" />);
    expect(getByText('JD')).toBeInTheDocument();
    expect(queryByRole('img')).not.toBeInTheDocument();
  });

  it('shows the first two letters of a single word', () => {
    const { getByText } = renderCUI(<Avatar text="clickhouse" />);
    expect(getByText('CL')).toBeInTheDocument();
  });

  it('keeps the fallback while the image loads', () => {
    const { getByText, getByAltText } = renderCUI(
      <Avatar
        text="Jane Doe"
        src="avatar.png"
        srcSet="avatar@2x.png 2x"
      />
    );
    expect(getByText('JD')).toBeInTheDocument();
    const image = getByAltText('Jane Doe');
    expect(image).toHaveAttribute('src', 'avatar.png');
    expect(image).toHaveAttribute('srcset', 'avatar@2x.png 2x');
  });

  it('replaces the fallback with the image once it loads', () => {
    const { queryByText, getByRole, getByAltText } = renderCUI(
      <Avatar
        text="Jane Doe"
        src="avatar.png"
      />
    );
    fireEvent.load(getByAltText('Jane Doe'));
    expect(queryByText('JD')).not.toBeInTheDocument();
    expect(getByRole('img', { name: 'Jane Doe' })).toBeInTheDocument();
  });

  it('keeps the fallback when the image fails', () => {
    const { getByText, getByAltText } = renderCUI(
      <Avatar
        text="Jane Doe"
        src="broken.png"
      />
    );
    fireEvent.error(getByAltText('Jane Doe'));
    expect(getByText('JD')).toBeInTheDocument();
  });

  it('passes className and attributes to the root', () => {
    const { getByTestId } = renderCUI(
      <Avatar
        text="Jane Doe"
        className="custom"
        data-testid="avatar"
      />
    );
    expect(getByTestId('avatar')).toHaveClass('custom');
  });
});

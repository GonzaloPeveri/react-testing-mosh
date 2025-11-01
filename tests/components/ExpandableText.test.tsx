import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ExpandableText from '../../src/components/ExpandableText';

/*
describe('Expandable Text', () => {
    it('should show text and button', async () => {
        const text = "Learning new skills can be challenging, but it is also incredibly rewarding. Each small step forward builds confidence and knowledge.Embracing mistakes as part of the journey allows growth and opens doors to opportunities you might never have imagined before.";
        render(<ExpandableText text={text} />);
        const text1 = screen.getByText(text.substring(0, 255) + "...");
        const button = screen.getByRole('button', { name: "Show More" });
        const user = userEvent.setup();
        await user.click(button);
        const text2 = screen.getByText(text);
    })
})
*/

describe('ExpandableText', () => {
    const limit = 255;
    const longText = "a".repeat(limit + 1);
    const truncatedText = longText.substring(0, limit) + "...";

    it('should render the full text if less than 255 characters', () => {
        render(<ExpandableText text="Short Text" />);

        const text = screen.getByText(/short Text/i);

    });

    it('should trucate text if longer than 255 characters', () => {
        render(<ExpandableText text={longText} />);

        expect(screen.getByText(truncatedText)).toBeInTheDocument();
        const button = screen.getByRole('button');
        expect(button).toHaveTextContent(/more/i);
    });

    it('should expand text when show more button is clicked', async () => {
        render(<ExpandableText text={longText} />);

        const button = screen.getByRole('button');
        const user = userEvent.setup();
        await user.click(button);

        expect(screen.getByText(longText)).toBeInTheDocument();
        expect(button).toHaveTextContent(/less/i);
    });

    it('should collapse text when show less button is clicked', async () => {
        render(<ExpandableText text={longText} />);
        const showMoreButton = screen.getByRole('button', { name: /more/i });
        const user = userEvent.setup();
        await user.click(showMoreButton);

        const showLessButton = screen.getByRole('button', { name: /less/i });
        await user.click(showLessButton);

        expect(screen.getByText(truncatedText)).toBeInTheDocument();
        expect(showMoreButton).toHaveTextContent(/more/i);
    });
})
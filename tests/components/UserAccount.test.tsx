import { render, screen } from '@testing-library/react';
import UserAccount from '../../src/components/UserAccount';
import { User } from '@auth0/auth0-react';



//queryByRole
//expect().notToBeInTheDocument();



describe('UserAccount', () => {
    it('should render edit button', () => {
        render(<UserAccount user={{ id: 1, name: "mosh", isAdmin: true }} />);

        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent(/edit/i);

    });
    it('should render edit button', () => {
        render(<UserAccount user={{ id: 1, name: "mosh", isAdmin: false }} />);

        const button = screen.queryByRole('button');
        expect(button).not.toBeInTheDocument();

    });
    it('should render user name', () => {
        const user: User = { id: 1, name: 'Mosh' };
        render(<UserAccount user={user} />);

        expect(screen.getByText(user.name)).toBeInTheDocument();

    });
})
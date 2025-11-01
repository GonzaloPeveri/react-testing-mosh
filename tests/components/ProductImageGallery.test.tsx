import { render, screen } from '@testing-library/react';
import ProductImageGallery from '../../src/components/ProductImageGallery';


describe('Product Image Gallery', () => {
    it('should render nothing if given an empty array', () => {
        const { container } = render(<ProductImageGallery imageUrls={[]} />)
        expect(container).toBeEmptyDOMElement();
    })
    it('should render imagenes', () => {
        const imageUrls = ['abx1vg0', 'abx1vg2'];
        render(<ProductImageGallery imageUrls={imageUrls} />);

        const images = screen.getAllByRole("img");
        expect(images).toHaveLength(2);
        imageUrls.forEach((url, index) => {
            //expect(images[index]).toHaveAttribute('src', url);
        })
    })
})
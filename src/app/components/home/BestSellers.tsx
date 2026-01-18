import MenuItemCard from "../MenuItemCard"
import SectionSeparator from "../SectionSeparator";

function BestSellers() {

    const handleAddToCart = (itemName: string) => {
        alert(`Added ${itemName} to cart!`);
    };
    return (
        <div className="min-h-screen container mx-auto px-4 xl:px-8">
            <SectionSeparator title="Our Signature Pizzas"
                subtitle="Best Sellers"
                description="Handcrafted with the finest ingredients and baked to perfection. Each pizza tells a story of flavor and tradition."
                center={true} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
                <MenuItemCard
                    title="Margherita Classic"
                    description="Fresh mozzarella, San Marzano tomatoes, fresh basil, and extra virgin olive oil on our signature crust"
                    imageUrl='https://images.unsplash.com/photo-1536623236482-d5b70aba5060?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    price={15.99}
                    rating={4.9}
                    popular={true}
                    onAddToCart={() => handleAddToCart('Margherita Classic')}
                />

                <MenuItemCard
                    title="Pepperoni Supreme"
                    description="Double pepperoni, mozzarella cheese, our special tomato sauce, and a hint of oregano"
                    imageUrl='https://images.unsplash.com/photo-1622880833523-7cf1c0bd4296?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    price={18.99}
                    rating={4.8}
                    popular={true}
                    onAddToCart={() => handleAddToCart('Pepperoni Supreme')}
                />

                <MenuItemCard
                    title="BBQ Chicken Delight"
                    description="Grilled chicken, red onions, cilantro, mozzarella, and our homemade BBQ sauce"
                    imageUrl='https://images.unsplash.com/photo-1623516375534-2997483d68aa?q=80&w=1226&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    price={19.99}
                    rating={4.7}
                    onAddToCart={() => handleAddToCart('BBQ Chicken Delight')}
                />


                <MenuItemCard
                    title="BBQ Chicken Delight"
                    description="Grilled chicken, red onions, cilantro, mozzarella, and our homemade BBQ sauce"
                    imageUrl='https://images.unsplash.com/photo-1623516375534-2997483d68aa?q=80&w=1226&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                    price={19.99}
                    rating={4.7}
                    onAddToCart={() => handleAddToCart('BBQ Chicken Delight')}
                />

            </div>



        </div>
    )
}

export default BestSellers

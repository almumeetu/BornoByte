import Image from 'next/image';

const products = [
  {
    id: 1,
    name: 'ERP Software',
    price: '$1200',
    image: '/erp.jpg',
  },
  {
    id: 2,
    name: 'Crypto Dashboard',
    price: '$500',
    image: '/crypto.jpg',
  },
  {
    id: 3,
    name: 'Project Manager',
    price: '$800',
    image: '/project.jpg',
  },
  {
    id: 4,
    name: 'Social Media Automation',
    price: '$300',
    image: '/social.jpg',
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-12 bg-gray-50 sm:py-16 lg:py-20">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl xl:text-5xl font-pj">Featured Products</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-4 sm:mt-16">
          {products.map((product) => (
            <div key={product.id} className="relative overflow-hidden bg-white border border-gray-200 rounded-lg group">
              <div className="overflow-hidden aspect-w-3 aspect-h-4">
                <Image className="object-cover w-full h-full transition-all duration-300 group-hover:scale-125" src={product.image} alt={product.name} width={300} height={400} />
              </div>
              <div className="px-4 py-5 sm:px-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900 font-pj">{product.name}</h3>
                  <p className="text-lg font-bold text-gray-900 font-pj">{product.price}</p>
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    className="w-full px-4 py-2 text-sm font-bold text-white transition-all duration-200 bg-gray-900 border-transparent rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
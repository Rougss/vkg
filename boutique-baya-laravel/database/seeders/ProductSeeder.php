<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Perles de Rein Traditionnelles en Pierres Naturelles',
                'description' => 'Perles artisanales en pierres naturelles, parfaites pour la méditation et le bien-être spirituel. Fabriquées à la main avec des pierres soigneusement sélectionnées.',
                'short_description' => 'Perles artisanales en pierres naturelles pour la méditation',
                'price' => 45.99,
                'original_price' => 59.99,
                'category' => 'Perles de Rein',
                'image_url' => '/images/products/prayer-beads-1.jpg',
                'images' => ['/images/products/prayer-beads-1.jpg', '/images/products/prayer-beads-1-alt.jpg'],
                'stock_quantity' => 25,
                'is_featured' => true,
                'tags' => ['méditation', 'pierres naturelles', 'artisanal'],
                'meta_title' => 'Perles de Rein en Pierres Naturelles - Boutique Baya',
                'meta_description' => 'Découvrez nos perles de rein traditionnelles en pierres naturelles. Parfaites pour la méditation et le bien-être spirituel.'
            ],
            [
                'name' => 'Brume Apaisante Rose & Lavande',
                'description' => 'Brume aromatique aux essences florales pour une ambiance relaxante. Mélange délicat de rose et lavande pour purifier l\'air et apaiser l\'esprit.',
                'short_description' => 'Brume aromatique aux essences florales relaxantes',
                'price' => 32.50,
                'category' => 'Brumes',
                'image_url' => '/images/products/aromatic-mist-1.jpg',
                'images' => ['/images/products/aromatic-mist-1.jpg'],
                'stock_quantity' => 40,
                'is_featured' => true,
                'tags' => ['rose', 'lavande', 'relaxation', 'aromathérapie'],
                'meta_title' => 'Brume Apaisante Rose & Lavande - Boutique Baya',
                'meta_description' => 'Brume aromatique naturelle aux essences de rose et lavande. Créez une ambiance apaisante dans votre intérieur.'
            ],
            [
                'name' => 'Encens Premium Bois de Santal',
                'description' => 'Encens artisanal au bois de santal pour vos moments de méditation. Parfum authentique et envoûtant pour une expérience sensorielle unique.',
                'short_description' => 'Encens artisanal au bois de santal',
                'price' => 28.99,
                'original_price' => 35.99,
                'category' => 'Encens',
                'image_url' => '/images/products/incense-sticks-1.jpg',
                'images' => ['/images/products/incense-sticks-1.jpg'],
                'stock_quantity' => 60,
                'is_featured' => false,
                'tags' => ['bois de santal', 'méditation', 'artisanal'],
                'meta_title' => 'Encens Premium Bois de Santal - Boutique Baya',
                'meta_description' => 'Encens artisanal au bois de santal authentique. Parfait pour la méditation et la relaxation.'
            ],
            [
                'name' => 'Perles Améthyste Véritable',
                'description' => 'Perles en améthyste authentique pour un bien-être optimal. Pierre de protection et de purification spirituelle.',
                'short_description' => 'Perles en améthyste authentique',
                'price' => 52.00,
                'category' => 'Perles de Rein',
                'image_url' => '/images/products/prayer-beads-2.jpg',
                'images' => ['/images/products/prayer-beads-2.jpg'],
                'stock_quantity' => 15,
                'is_featured' => false,
                'tags' => ['améthyste', 'protection', 'purification'],
                'meta_title' => 'Perles Améthyste Véritable - Boutique Baya',
                'meta_description' => 'Perles de rein en améthyste véritable. Pierre de protection et purification spirituelle.'
            ],
            [
                'name' => 'Brume Énergisante Eucalyptus',
                'description' => 'Mélange d\'huiles essentielles revigorantes pour dynamiser votre journée. Parfum frais et tonifiant.',
                'short_description' => 'Brume énergisante aux huiles essentielles',
                'price' => 29.99,
                'category' => 'Brumes',
                'image_url' => '/images/products/aromatic-mist-2.jpg',
                'images' => ['/images/products/aromatic-mist-2.jpg'],
                'stock_quantity' => 35,
                'is_featured' => true,
                'tags' => ['eucalyptus', 'énergisant', 'huiles essentielles'],
                'meta_title' => 'Brume Énergisante Eucalyptus - Boutique Baya',
                'meta_description' => 'Brume énergisante à l\'eucalyptus. Revitalisez votre espace avec cette composition rafraîchissante.'
            ],
            [
                'name' => 'Encens Fleur de Jasmin',
                'description' => 'Parfum délicat de fleurs de jasmin pour une détente profonde. Encens traditionnel aux notes florales subtiles.',
                'short_description' => 'Encens aux fleurs de jasmin',
                'price' => 24.50,
                'category' => 'Encens',
                'image_url' => '/images/products/incense-sticks-2.jpg',
                'images' => ['/images/products/incense-sticks-2.jpg'],
                'stock_quantity' => 45,
                'is_featured' => false,
                'tags' => ['jasmin', 'floral', 'détente'],
                'meta_title' => 'Encens Fleur de Jasmin - Boutique Baya',
                'meta_description' => 'Encens traditionnel aux fleurs de jasmin. Parfum délicat pour une ambiance apaisante.'
            ],
            [
                'name' => 'Perles Quartz Rose',
                'description' => 'Perles en quartz rose pour l\'amour de soi et la compassion. Pierre de douceur et d\'harmonie intérieure.',
                'short_description' => 'Perles en quartz rose',
                'price' => 48.50,
                'category' => 'Perles de Rein',
                'image_url' => '/images/products/prayer-beads-3.jpg',
                'images' => ['/images/products/prayer-beads-3.jpg'],
                'stock_quantity' => 20,
                'is_featured' => false,
                'tags' => ['quartz rose', 'amour', 'compassion'],
                'meta_title' => 'Perles Quartz Rose - Boutique Baya',
                'meta_description' => 'Perles de rein en quartz rose authentique. Pierre d\'amour de soi et de compassion.'
            ],
            [
                'name' => 'Brume Purifiante Sauge Blanche',
                'description' => 'Brume purifiante à la sauge blanche pour nettoyer les énergies. Rituel de purification traditionnel.',
                'short_description' => 'Brume purifiante à la sauge blanche',
                'price' => 35.00,
                'category' => 'Brumes',
                'image_url' => '/images/products/aromatic-mist-3.jpg',
                'images' => ['/images/products/aromatic-mist-3.jpg'],
                'stock_quantity' => 30,
                'is_featured' => false,
                'tags' => ['sauge blanche', 'purification', 'nettoyage énergétique'],
                'meta_title' => 'Brume Purifiante Sauge Blanche - Boutique Baya',
                'meta_description' => 'Brume purifiante à la sauge blanche traditionnelle. Nettoyez les énergies de votre espace.'
            ],
            [
                'name' => 'Encens Myrrhe Authentique',
                'description' => 'Encens de myrrhe pure pour les rituels spirituels. Parfum profond et mystique aux propriétés purifiantes.',
                'short_description' => 'Encens de myrrhe pure',
                'price' => 31.99,
                'original_price' => 39.99,
                'category' => 'Encens',
                'image_url' => '/images/products/incense-sticks-3.jpg',
                'images' => ['/images/products/incense-sticks-3.jpg'],
                'stock_quantity' => 25,
                'is_featured' => false,
                'tags' => ['myrrhe', 'rituel', 'purification'],
                'meta_title' => 'Encens Myrrhe Authentique - Boutique Baya',
                'meta_description' => 'Encens de myrrhe pure et authentique. Parfait pour vos rituels et pratiques spirituelles.'
            ]
        ];

        foreach ($products as $productData) {
            Product::create($productData);
        }
    }
}
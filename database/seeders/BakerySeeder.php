<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BakerySeeder extends Seeder
{
    public function run(): void
    {
        DB::table('bakeries')->insert([

            [
                'name' => 'Golden Bread Bakery',
                'city' => 'Damascus',
                'latitude' => 33.513807,
                'longitude' => 36.276527,
                'description' => 'Fresh traditional Syrian bread baked daily.',
                'image_url' => 'https://picsum.photos/200/300?random=1',
                'rating_average' => 4.8,
            ],

            [
                'name' => 'Al Amir Bakery',
                'city' => 'Aleppo',
                'latitude' => 36.202104,
                'longitude' => 37.134260,
                'description' => 'Known for crispy saj bread and pastries.',
                'image_url' => 'https://picsum.photos/200/300?random=2',
                'rating_average' => 4.6,
            ],

            [
                'name' => 'Sunrise Bakery',
                'city' => 'Homs',
                'latitude' => 34.732290,
                'longitude' => 36.713050,
                'description' => 'Modern bakery with multiple bread types.',
                'image_url' => 'https://picsum.photos/200/300?random=3',
                'rating_average' => 4.3,
            ],

            [
                'name' => 'Al Reef Bakery',
                'city' => 'Damascus',
                'latitude' => 33.505600,
                'longitude' => 36.298900,
                'description' => 'Famous for hot tanoor bread.',
                'image_url' => 'https://picsum.photos/200/300?random=4',
                'rating_average' => 4.1,
            ],

            [
                'name' => 'Sweet Oven Bakery',
                'city' => 'Latakia',
                'latitude' => 35.523333,
                'longitude' => 35.790278,
                'description' => 'High-quality pastries and manakish.',
                'image_url' => 'https://picsum.photos/200/300?random=5',
                'rating_average' => 4.9,
            ],

            [
                'name' => 'Al Baraka Bakery',
                'city' => 'Daraa',
                'latitude' => 32.618912,
                'longitude' => 36.102911,
                'description' => 'Affordable and delicious bread.',
                'image_url' => 'https://picsum.photos/200/300?random=6',
                'rating_average' => 3.9,
            ],

            [
                'name' => 'Family Bread Bakery',
                'city' => 'Tartous',
                'latitude' => 34.889022,
                'longitude' => 35.886589,
                'description' => 'Family-owned bakery with traditional recipes.',
                'image_url' => 'https://picsum.photos/200/300?random=7',
                'rating_average' => 4.4,
            ],

            [
                'name' => 'Old Town Bakery',
                'city' => 'Hama',
                'latitude' => 35.131780,
                'longitude' => 36.759510,
                'description' => 'Ancient-style tanoor bread.',
                'image_url' => 'https://picsum.photos/200/300?random=8',
                'rating_average' => 4.2,
            ],

            [
                'name' => 'Al Saad Bakery',
                'city' => 'Damascus',
                'latitude' => 33.499440,
                'longitude' => 36.292100,
                'description' => 'Perfect mix of quality and price.',
                'image_url' => 'https://picsum.photos/200/300?random=9',
                'rating_average' => 4.7,
            ],

            [
                'name' => 'Bread House',
                'city' => 'Sweida',
                'latitude' => 32.707500,
                'longitude' => 36.568050,
                'description' => 'Daily fresh tanoor and pastries.',
                'image_url' => 'https://picsum.photos/200/300?random=10',
                'rating_average' => 4.0,
            ],

            [
                'name' => 'Al Nour Bakery',
                'city' => 'Idlib',
                'latitude' => 35.930620,
                'longitude' => 36.631720,
                'description' => 'Specialty in thin saj bread.',
                'image_url' => 'httpsum.photos/200/300?random=11',
                'rating_average' => 4.5,
            ],

            [
                'name' => 'Eastern Bread Bakery',
                'city' => 'Raqqa',
                'latitude' => 35.950000,
                'longitude' => 39.016670,
                'description' => 'Eastern-style bread and tannour.',
                'image_url' => 'https://picsum.photos/200/300?random=12',
                'rating_average' => 3.8,
            ],

            [
                'name' => 'Fresh Bake',
                'city' => 'Deir ez-Zor',
                'latitude' => 35.333332,
                'longitude' => 40.150002,
                'description' => 'Modern bakery with pastries and croissants.',
                'image_url' => 'https://picsum.photos/200/300?random=13',
                'rating_average' => 4.9,
            ],

            [
                'name' => 'Al Kheir Bakery',
                'city' => 'Qamishli',
                'latitude' => 37.053240,
                'longitude' => 41.221390,
                'description' => 'Soft bread and special oven techniques.',
                'image_url' => 'https://picsum.photos/200/300?random=14',
                'rating_average' => 4.3,
            ],

            [
                'name' => 'City Bakehouse',
                'city' => 'Damascus',
                'latitude' => 33.517407,
                'longitude' => 36.280909,
                'description' => 'Urban bakery with premium quality.',
                'image_url' => 'https://picsum.photos/200/300?random=15',
                'rating_average' => 4.6,
            ],
        ]);
    }
}

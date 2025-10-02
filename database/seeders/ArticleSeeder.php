<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use Faker\Factory as Faker;

class ArticleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();

        // Realistic arrays for seeding
        $titles = [
            "The Future of Web Development",
            "10 Tips to Improve Your Programming Skills",
            "Laravel vs Node.js: Which One Should You Choose?",
            "The Rise of AI in Everyday Life",
            "Best Practices for Writing Clean Code",
            "Exploring Cloud Native Technologies",
            "How to Build a Full-Stack Application",
            "Cybersecurity Essentials for Developers",
            "A Beginner’s Guide to Docker",
            "The Importance of Database Optimization"
        ];

        $images = [
            "https://source.unsplash.com/random/800x600?technology",
            "https://source.unsplash.com/random/800x600?programming",
            "https://source.unsplash.com/random/800x600?ai",
            "https://source.unsplash.com/random/800x600?cloud",
            "https://source.unsplash.com/random/800x600?computer",
        ];

        $statuses = ["draft", "published", "archived"];

        foreach (range(1, 30) as $i) {
            $title = $faker->randomElement($titles);
            Article::create([
                'title' => $title,
                'slug' => Str::slug($title) . '-' . $i, // unique slug
                'excerpt' => $faker->sentence(20),
                'content' => $faker->paragraphs(5, true),
                'image_url' => $faker->randomElement($images),
                'author_id' => $faker->numberBetween(1, 40), // assuming 5 users seeded
                'status' => $faker->randomElement($statuses),
                'published_at' => $faker->dateTimeBetween('-6 months', 'now'),
            ]);
        }
    }
}

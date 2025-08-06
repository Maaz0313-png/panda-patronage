<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\BlogTag;
use Illuminate\Database\Seeder;

class ArticlesSeeder extends Seeder
{
    public function run(): void
    {
        // Get blog tags
        $uxDesignTag = BlogTag::where('name', 'UX Design')->first();
        $uiDesignTag = BlogTag::where('name', 'UI Design')->first();

        // Create or get authors
        $anastasia = \App\Models\Author::firstOrCreate(
            ['name' => 'Anastasia Solovyova'],
            ['image' => '/images/articles/authors/anastasia-solovyova.jpg']
        );

        $david = \App\Models\Author::firstOrCreate(
            ['name' => 'David Johnson'],
            ['image' => '/images/articles/authors/david-johnson.jpg']
        );

        $articles = [
            [
                'slug' => 'the-ux-revolution-shaping-digital-experiences',
                'image' => '/images/articles/ux-revolution.png',
                'date' => 'Nov 24, 2023',
                'blog_tag_id' => $uxDesignTag->id,
                'author_id' => $anastasia->id,
                'title' => 'The UX Revolution: Shaping Digital Experiences',
                'excerpt' => 'User Experience (UX) design is at the forefront of creating digital products that users love.',
                'content' => [
                    "In today's fast-paced digital world, User Experience (UX) design is more important than ever. Companies are realizing that a seamless, intuitive, and delightful user experience is key to building customer loyalty and driving business success."
                ],
                'read_time' => "4 min read",
            ],
            [
                'slug' => 'mastering-ui-design-trends-a-deep-dive',
                'image' => '/images/articles/mastering-ui-trends.png',
                'date' => 'Dec 24, 2023',
                'blog_tag_id' => $uiDesignTag->id,
                'author_id' => $david->id,
                'title' => 'Mastering UI Design Trends: A Deep Dive',
                'excerpt' => 'User Interface (UI) design is an art that constantly evolves. To create digital experiences that captivate and engage.',
                'content' => [
                    "UI design trends are constantly evolving, shaping the way users interact with digital products. Staying updated with the latest trends is crucial for designers who want to create captivating and effective interfaces.",
                    "## The Rise of Minimalism\n\nMinimalist design continues to dominate UI trends. Clean layouts, ample whitespace, and simple color palettes help users focus on content and actions without distractions."
                ],
                'read_time' => "5 min read",
            ],
        ];

        foreach ($articles as $articleData) {
            Article::create($articleData);
        }
    }
}
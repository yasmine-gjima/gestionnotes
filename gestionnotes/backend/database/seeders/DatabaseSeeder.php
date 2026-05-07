<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $user = User::factory()->create([
            'name' => 'Utilisateur démo',
            'email' => 'demo@example.com',
        ]);

        $user->notes()->createMany([
            [
                'title' => 'Bienvenue sur vos notes',
                'content' => 'Connectez-vous et gérez vos idées comme des post-it.',
                'priority' => 'low',
            ],
            [
                'title' => 'Rappel cours CPI2',
                'content' => 'Préparer la démonstration du projet web.',
                'priority' => 'medium',
            ],
            [
                'title' => 'Urgent : rendu projet',
                'content' => 'Vérifier les validations API et les messages utilisateur.',
                'priority' => 'high',
            ],
        ]);
    }
}

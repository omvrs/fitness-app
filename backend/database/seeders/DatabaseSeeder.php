<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\Category;
use App\Models\Exercise;
use App\Models\NutritionPlan;
use App\Models\Program;
use App\Models\Role;
use App\Models\Testimonial;
use App\Models\Trainer;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::firstOrCreate(['slug' => 'admin'], ['name' => 'Administrateur']);
        $coachRole = Role::firstOrCreate(['slug' => 'coach'], ['name' => 'Coach']);
        $memberRole = Role::firstOrCreate(['slug' => 'member'], ['name' => 'Membre']);

        $admin = User::firstOrCreate(['email' => 'admin@elitefitnesshub.com'], [
            'name' => 'Nadia El Mansouri',
            'password' => Hash::make('password'),
            'role_id' => $adminRole->id,
            'email_verified_at' => now(),
        ]);

        $coach = User::firstOrCreate(['email' => 'coach@elitefitnesshub.com'], [
            'name' => 'Karim Bensaid',
            'password' => Hash::make('password'),
            'role_id' => $coachRole->id,
            'email_verified_at' => now(),
        ]);

        $member = User::firstOrCreate(['email' => 'member@elitefitnesshub.com'], [
            'name' => 'Sara Amrani',
            'password' => Hash::make('password'),
            'role_id' => $memberRole->id,
            'email_verified_at' => now(),
        ]);

        foreach ([$admin, $coach, $member] as $user) {
            $user->profile()->updateOrCreate(['user_id' => $user->id], ['goal' => 'Force et recomposition', 'height_cm' => 178, 'weight_kg' => 78.6]);
        }

        Trainer::firstOrCreate(['user_id' => $coach->id], [
            'specialty' => 'Force & hypertrophie',
            'rating' => 4.9,
            'bio' => 'Coach certifié en programmation powerbuilding et suivi de progression.',
            'image' => 'https://images.unsplash.com/photo-1567013127542-490d757e51fc',
        ]);

        $exercises = collect([
            ['Développé couché', 'Pectoraux', 'Barre', 'Gardez les omoplates serrées et contrôlez la descente.'],
            ['Tractions pronation', 'Dos', 'Poids du corps', 'Initiez le mouvement avec les dorsaux, pas les biceps.'],
            ['Squat arrière', 'Jambes', 'Barre', 'Conservez une trajectoire stable et une bonne profondeur.'],
            ['Développé militaire', 'Épaules', 'Barre', 'Gainage fort, barre proche du visage.'],
            ['Curl incliné', 'Bras', 'Haltères', 'Évitez l’élan et contrôlez l’étirement.'],
            ['Planche lestée', 'Abdominaux', 'Poids du corps', 'Rétroversion du bassin et respiration stable.'],
            ['Rameur intervalles', 'Cardio', 'Rameur', 'Gardez une cadence régulière et puissante.'],
        ])->map(fn ($item) => Exercise::firstOrCreate(['name' => $item[0]], [
            'muscle_group' => $item[1],
            'difficulty' => 'Intermédiaire',
            'equipment' => $item[2],
            'instructions' => $item[3],
            'media_url' => null,
            'common_mistakes' => ['Amplitude incomplète', 'Charge trop lourde', 'Respiration bloquée'],
        ]));

        $program = Program::firstOrCreate(['title' => 'Prise de masse Elite'], [
            'description' => 'Programme hypertrophie structuré avec surcharge progressive.',
            'goal' => 'Prise de masse',
            'difficulty' => 'Intermédiaire',
            'duration_weeks' => 12,
            'image' => 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e',
            'is_featured' => true,
        ]);

        $exercises->each(fn ($exercise, $index) => $program->exercises()->syncWithoutDetaching([
            $exercise->id => ['day' => ($index % 4) + 1, 'sets' => 4, 'repetitions' => '8-12', 'rest_seconds' => 90, 'sort_order' => $index],
        ]));

        $plan = NutritionPlan::firstOrCreate(['title' => 'Lean bulk'], [
            'description' => 'Plan de prise de masse propre avec macros équilibrées.',
            'goal' => 'Prise de masse',
            'calories' => 2950,
            'protein_g' => 190,
            'carbs_g' => 355,
            'fat_g' => 85,
            'shopping_list' => ['riz', 'poulet', 'oeufs', 'avoine', 'huile olive'],
        ]);

        $plan->meals()->firstOrCreate(['name' => 'Bowl poulet riz'], [
            'meal_type' => 'Déjeuner',
            'calories' => 720,
            'protein_g' => 52,
            'carbs_g' => 88,
            'fat_g' => 18,
        ]);

        foreach (['Entraînement', 'Nutrition', 'Suppléments', 'Motivation', 'Récupération'] as $name) {
            $category = Category::firstOrCreate(['slug' => Str::slug($name)], ['name' => $name, 'type' => 'blog']);
            BlogPost::firstOrCreate(['slug' => Str::slug("Guide {$name}")], [
                'user_id' => $admin->id,
                'category_id' => $category->id,
                'title' => "Guide {$name}",
                'excerpt' => "Conseils pratiques pour progresser en {$name}.",
                'content' => '<p>Article riche éditable depuis le dashboard administrateur.</p>',
                'tags' => [$category->slug, 'fitness'],
                'published_at' => now(),
            ]);
        }

        Testimonial::firstOrCreate(['user_id' => $member->id], [
            'rating' => 5,
            'body' => 'Le suivi coach et les plans nutrition m’ont donné une trajectoire claire.',
            'is_featured' => true,
        ]);
    }
}


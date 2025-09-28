<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('phone')->nullable()->after('email');
            $table->date('date_of_birth')->nullable()->after('phone');
            $table->enum('gender', ['male', 'female', 'other'])->nullable()->after('date_of_birth');
            $table->string('profile_picture')->nullable()->after('gender');
            $table->boolean('is_admin')->default(false)->after('profile_picture');
            $table->boolean('newsletter_subscribed')->default(false)->after('is_admin');
            $table->json('preferences')->nullable()->after('newsletter_subscribed');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'phone',
                'date_of_birth', 
                'gender',
                'profile_picture',
                'is_admin',
                'newsletter_subscribed',
                'preferences'
            ]);
        });
    }
};
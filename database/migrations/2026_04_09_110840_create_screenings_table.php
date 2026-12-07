<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('screenings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('patient_id')->constrained()->onDelete('cascade');
            $table->foreignId('doctor_id')->constrained('users')->onDelete('cascade');

            // Path gambar yang disimpan di storage Laravel
            $table->string('original_image_path');
            $table->longText('gradcam_image_base64')->nullable();

            // Hasil Prediksi AI
            $table->string('ai_prediction'); // normal, cataract, glaucoma, diabetic_retinopathy
            $table->decimal('confidence_score', 5, 2);
            $table->json('all_probabilities')->nullable();

            // Validasi Dokter
            $table->enum('doctor_validation', ['pending', 'approved', 'rejected', 'corrected'])->default('pending');
            $table->string('corrected_label')->nullable();
            $table->text('doctor_notes')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('screenings');
    }
};

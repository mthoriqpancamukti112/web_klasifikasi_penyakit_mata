<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Screening extends Model
{
    use HasFactory;

    protected $fillable = [
        'patient_id',
        'doctor_id',
        'original_image_path',
        'gradcam_image_base64',
        'ai_prediction',
        'confidence_score',
        'all_probabilities',
        'doctor_validation',
        'corrected_label',
        'doctor_notes'
    ];

    protected $casts = [
        'all_probabilities' => 'array',
        'confidence_score' => 'decimal:2',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    public function doctor()
    {
        return $this->belongsTo(User::class, 'doctor_id');
    }
}

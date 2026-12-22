<?php

declare(strict_types=1);

namespace App\Http\Controllers\Pdf;

use App\Enums\CivilStatus;
use App\Enums\Gender;
use App\Enums\TagType;
use App\Http\Controllers\Controller;
use App\Models\Member;
use App\Models\Tag;
use Barryvdh\DomPDF\Facade\Pdf as DomPdf;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Gate;

final class MemberFormPdfController extends Controller
{
    /**
     * Stream a blank member form to be printed and filled by hand.
     */
    public function __invoke(): Response
    {
        Gate::authorize('create', Member::class);

        return DomPdf::loadView('pdf.member_form', [
            'title' => __('member_form.title'),
            'genders' => Gender::cases(),
            'civilStatuses' => CivilStatus::cases(),
            'skills' => Tag::getWithType(TagType::SKILL->value),
            'categories' => Tag::getWithType(TagType::CATEGORY->value),
        ])
            ->stream('member_form.pdf');
    }
}

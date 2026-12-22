<?php

declare(strict_types=1);

use App\Enums\TagType;
use App\Enums\TenantPermission;
use App\Models\Tag;

use function Pest\Laravel\get;

it('cannot be rendered if not authenticated', function (): void {
    get(route('members.form.pdf'))
        ->assertRedirect(route('login'));
});

describe('if user has permission', function (): void {
    it('can print the blank member form', function (): void {
        Tag::findOrCreate('Music', TagType::SKILL->value);
        Tag::findOrCreate('Youth', TagType::CATEGORY->value);

        asUserWithPermission(TenantPermission::MEMBERS_MANAGE, TenantPermission::MEMBERS_CREATE)
            ->get(route('members.form.pdf'))
            ->assertSuccessful()
            ->assertHeader('content-type', 'application/pdf');
    });
});

describe('if user does not have permission', function (): void {
    it('cannot print the blank member form', function (): void {
        asUserWithoutPermission()
            ->get(route('members.form.pdf'))
            ->assertForbidden();
    });
});

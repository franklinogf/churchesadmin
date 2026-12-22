<x-layouts.pdf :$title>

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            line-height: 1.2;
        }

        .section-title {
            font-size: 14px;
            font-weight: bold;
            border-bottom: 2px solid #000;
            margin: 18px 0 10px 0;
            padding-bottom: 3px;
        }

        table.fields {
            width: 100%;
            border-collapse: collapse;
        }

        table.fields td {
            padding: 0 6px 12px 0;
            vertical-align: bottom;
        }

        .label {
            font-size: 10px;
            color: #444;
        }

        .write-line {
            border-bottom: 1px solid #000;
            height: 20px;
        }

        .options {
            margin-top: 4px;
        }

        .option {
            display: inline-block;
            margin-right: 14px;
            margin-bottom: 6px;
        }

        .box {
            display: inline-block;
            width: 11px;
            height: 11px;
            border: 1px solid #000;
            margin-right: 4px;
            vertical-align: middle;
        }
    </style>

    <div class="section-title">{{ __('member_form.personal_information') }}</div>

    <table class="fields">
        <tr>
            <td style="width: 50%">
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.name') }}</div>
            </td>
            <td style="width: 50%">
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.last_name') }}</div>
            </td>
        </tr>
        <tr>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.email') }}</div>
            </td>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.phone') }}</div>
            </td>
        </tr>
        <tr>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.date_of_birth') }} (__ / __ / ____)</div>
            </td>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.baptism_date') }} (__ / __ / ____)</div>
            </td>
        </tr>
        <tr>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.salvation_date') }} (__ / __ / ____)</div>
            </td>
            <td></td>
        </tr>
    </table>

    <div class="label">{{ __('member_form.gender') }}</div>
    <div class="options">
        @foreach ($genders as $gender)
            <span class="option"><span class="box"></span>{{ $gender->label() }}</span>
        @endforeach
    </div>

    <div class="label" style="margin-top: 8px">{{ __('member_form.civil_status') }}</div>
    <div class="options">
        @foreach ($civilStatuses as $civilStatus)
            <span class="option"><span class="box"></span>{{ $civilStatus->label() }}</span>
        @endforeach
    </div>

    @if ($skills->isNotEmpty())
        <div class="section-title">{{ __('member_form.skills') }}</div>
        <div class="options">
            @foreach ($skills as $skill)
                <span class="option"><span class="box"></span>{{ $skill->name }}</span>
            @endforeach
        </div>
    @endif

    @if ($categories->isNotEmpty())
        <div class="section-title">{{ __('member_form.categories') }}</div>
        <div class="options">
            @foreach ($categories as $category)
                <span class="option"><span class="box"></span>{{ $category->name }}</span>
            @endforeach
        </div>
    @endif

    <div class="section-title">{{ __('member_form.address') }}</div>

    <table class="fields">
        <tr>
            <td style="width: 50%">
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.address_1') }}</div>
            </td>
            <td style="width: 50%">
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.address_2') }}</div>
            </td>
        </tr>
        <tr>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.city') }}</div>
            </td>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.state') }}</div>
            </td>
        </tr>
        <tr>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.country') }}</div>
            </td>
            <td>
                <div class="write-line"></div>
                <div class="label">{{ __('member_form.zip_code') }}</div>
            </td>
        </tr>
    </table>

    <div class="section-title">{{ __('member_form.ministries_to_serve') }}</div>
    @foreach ([1, 2, 3] as $number)
        <div class="write-line" style="margin-bottom: 8px"><span class="label">{{ $number }}.</span></div>
    @endforeach

</x-layouts.pdf>

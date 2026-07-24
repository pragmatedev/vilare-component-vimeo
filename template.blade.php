<div
    {{
        $attributes
            ->class(['component-background', '-static' => !$absolute, '-absolute' => $absolute])
            ->merge([
                'x-data' => 'component_background',
                'data-video' => $video,
                'data-caption' => __('Video player', 'vilare'),
                'data-autoplay' => $autoplay ? 'true' : 'false',
                'style' => '--background-color: ' . esc_attr($background),
                ':class' => "{ '-visible': isVisible, '-loaded': isVideoLoaded }",
            ])
    }}
>
    <div class="component-background__image">
        {!! wp_get_attachment_image($image, 'large', false) !!}
    </div>

    <div
        x-ref="player"
        class="component-background__video"
        :class="{ '-controls-visible': !autoplay }"
    ></div>
</div>

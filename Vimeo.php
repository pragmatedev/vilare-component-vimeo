<?php
namespace Vilare\Components;

use Vilare\Core\Components\Component;

class Vimeo extends Component
{
    public function __construct(
        int $image = 0,
        string $video = '',
        string $background = '#000000',
        bool $autoplay = false,
        bool $absolute = false,
    )
    {
        $this->setId('vimeo');
        $this->setTitle('Vimeo');
        $this->setSchema(
            [
                'image' => 'required|integer',
                'video' => 'nullable|string',
                'background' => 'required|string',
                'autoplay' => 'boolean',
                'absolute' => 'boolean',
            ]
        );
        $this->setData(
            [
                'image' => $image,
                'video' => $video,
                'background' => $background,
                'autoplay' => $autoplay,
                'absolute' => $absolute,
            ]
        );
    }
}

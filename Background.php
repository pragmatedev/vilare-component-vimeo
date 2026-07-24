<?php
namespace Vilare\Components;

use Vilare\Core\Components\Component;

class Background extends Component
{
    public function __construct(
        int $image = 0,
        string $video = '',
        string $background = '#000000',
        bool $autoplay = false,
        bool $absolute = false,
    )
    {
        $this->setId('background');
        $this->setTitle('Background');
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

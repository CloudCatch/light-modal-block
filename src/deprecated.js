/**
 * External dependencies
 */
import classNames from 'classnames';

/**
 * WordPress dependencies
 */
import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';
import { SVG, Path } from '@wordpress/components';

/**
 * Internal dependencies
 */
import metadata from './block.json';

/**
 * Close button markup from before it had an accessible name.
 *
 * Gutenberg does not inherit attributes, supports, or apiVersion.
 * They have to be set here or the old save runs with empty attributes
 * and cannot match content saved by that version.
 *
 * @param {Object} props Block props.
 * @return {Element} Block save element.
 */
function saveV1( props ) {
	const { attributes } = props;
	const {
		id,
		width,
		backdropColor,
		enableCloseButton,
		closeIconColor,
		closeBackgroundColor,
		triggerDelay,
		enableTriggerDelay,
		triggerSelector,
		cookieDuration,
		interactionSetsCookie,
		autoplayMedia,
	} = attributes;

	const widthWithUnit = Number.isFinite( width ) ? width + '%' : width;

	const blockProps = useBlockProps.save( {
		style: widthWithUnit ? { maxWidth: widthWithUnit } : undefined,
	} );

	const wrapperBlockProps = {
		role: 'dialog',
		'aria-modal': true,
		className: classNames(
			'wp-block-cloudcatch-light-modal-block__wrapper'
		),
		style: backdropColor ? { backgroundColor: backdropColor } : undefined,
		'data-trigger-delay': enableTriggerDelay ? triggerDelay : undefined,
		'data-trigger-selector': triggerSelector || undefined,
		'data-cookie-duration': cookieDuration || undefined,
		'data-cookie-interaction': interactionSetsCookie || undefined,
		'data-autoplay-media': autoplayMedia || undefined,
		'data-modal-id': id,
	};

	return (
		<div { ...wrapperBlockProps }>
			<div { ...blockProps }>
				<div
					{ ...useInnerBlocksProps.save( {
						className:
							'wp-block-cloudcatch-light-modal-block__content',
					} ) }
				/>
				{ enableCloseButton && (
					<button
						className="wp-block-cloudcatch-light-modal-block__close"
						style={ { backgroundColor: closeBackgroundColor } }
					>
						<SVG
							xmlns="http://www.w3.org/2000/svg"
							width="14"
							height="14"
							viewBox="0 0 24 24"
						>
							<Path
								d="M24 1.2 22.8 0 12 10.8 1.2 0 0 1.2 10.8 12 0 22.8 1.2 24 12 13.2 22.8 24l1.2-1.2L13.2 12 24 1.2z"
								{ ...{ fill: closeIconColor } }
							/>
						</SVG>
					</button>
				) }
			</div>
		</div>
	);
}

export default [
	{
		apiVersion: metadata.apiVersion,
		attributes: metadata.attributes,
		supports: metadata.supports,
		save: saveV1,
	},
];

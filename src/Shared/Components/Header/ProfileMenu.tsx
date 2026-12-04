/*
 * Copyright (c) 2024. Devtron Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import { TOKEN_COOKIE_NAME } from '@Common/Constants'
import { copyToClipboard, getAlphabetIcon, getCookie } from '@Common/Helper'
import { clearCookieOnLogout } from '@Shared/Helpers'
import { useMainContext } from '@Shared/Providers'
import { ToastManager, ToastVariantType } from '@Shared/Services'
import { ROUTER_URLS } from '@PagesDevtron2.0/index'

import { Icon } from '../Icon'
import { Popover, usePopover } from '../Popover'
import { ThemeSwitcher } from '../ThemeSwitcher'
import { ProfileMenuProps } from './types'

export const ProfileMenu = ({ user, onClick }: ProfileMenuProps) => {
    // HOOKS
    const { viewIsPipelineRBACConfiguredNode, profileMenuLinks } = useMainContext()

    const { open, overlayProps, popoverProps, triggerProps, scrollableRef, closePopover } = usePopover({
        id: 'profile-menu',
        alignment: 'end',
        width: 250,
    })

    // ELEMENTS
    const triggerElement = useMemo(
        () => (
            <button
                type="button"
                data-testid="profile-button"
                className="dc__transparent bg__secondary border__secondary br-18 flex dc__gap-4 p-4"
                onClick={onClick}
            >
                {getAlphabetIcon(user, 'dc__no-shrink m-0-imp icon-dim-24')}
                <Icon name="ic-caret-down-small" color="N700" rotateBy={open ? 180 : 0} />
            </button>
        ),
        [open],
    )

    // HANDLERS
    const handleCopyToken = async () => {
        try {
            const token = getCookie(TOKEN_COOKIE_NAME)
            await copyToClipboard(token)

            ToastManager.showToast({
                variant: ToastVariantType.success,
                description: 'Token copied to clipboard',
            })

            closePopover()
        } catch {
            // noop
        }
    }

    const onLogout = () => {
        closePopover()
        clearCookieOnLogout()
    }

    return (
        <Popover
            open={open}
            overlayProps={overlayProps}
            popoverProps={popoverProps}
            triggerProps={triggerProps}
            triggerElement={triggerElement}
            buttonProps={null}
        >
            <div ref={scrollableRef} className="dc__overflow-auto">
                <div className="p-4">
                    <div className="flex dc__content-space dc__gap-8 px-8 py-6">
                        <div>
                            <p className="m-0 fs-13 lh-1-5 fw-4 cn-9 dc__truncate">{user}</p>
                        </div>
                        {getAlphabetIcon(user, 'dc__no-shrink m-0-imp fs-16 icon-dim-36')}
                    </div>
                </div>
                <div className="px-4 py-2 border__secondary-translucent--top">
                    <button
                        type="button"
                        data-testid="copy-token-button"
                        className="dc__transparent w-100 flex left dc__gap-8 px-8 py-6 br-4 dc__tab-focus dc__hover-n50"
                        onClick={handleCopyToken}
                    >
                        <Icon name="ic-key" color="N700" />
                        <span className="flex-grow-1 fs-13 lh-1-5 fw-4 cn-9 dc__text-justify">Copy my API token</span>
                    </button>
                </div>
                <div className="px-4 py-2 border__secondary-translucent--top">
                    {profileMenuLinks?.map(({ id, label, to, icon }) => (
                        <Link
                            key={id}
                            to={to}
                            data-testid={`profile-menu-link-${id}`}
                            className="flex dc__gap-8 px-8 py-6 br-4 dc__tab-focus dc__hover-n50"
                            onClick={closePopover}
                        >
                            <span className="flex-grow-1 fs-13 lh-1-5 fw-4 cn-9">{label}</span>
                            <Icon name={icon} color="N700" />
                        </Link>
                    ))}
                    <ThemeSwitcher onClick={closePopover} />
                    {viewIsPipelineRBACConfiguredNode}
                </div>
                <div className="px-4 py-2 border__secondary-translucent--top">
                    <Link
                        to={ROUTER_URLS.LOGIN.ROOT}
                        className="flex dc__gap-8 px-8 py-6 br-4 dc__hover-r50"
                        onClick={onLogout}
                    >
                        <span className="flex-grow-1 fs-13 lh-1-5 fw-4 cr-5">Logout</span>
                        <Icon name="ic-logout" color="R500" />
                    </Link>
                </div>
            </div>
        </Popover>
    )
}
